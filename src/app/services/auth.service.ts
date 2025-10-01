import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root', // Torna o serviço disponível em toda a aplicação
})
export class AuthService {
  private apiUrl = 'http://localhost:3014/usuarios'; // URL da API (simulada com JSON Server)
  private readonly CHAVE_AUTH = 'usuarioLogado'; // Chave usada no localStorage para guardar usuário logado

  // BehaviorSubject guarda o estado atual do usuário (logado ou não)
  private _currentUserSubject: BehaviorSubject<any>;
  public currentUser$: Observable<any>; // Observable para outros componentes se inscreverem e reagirem às mudanças

  constructor(private router: Router, private http: HttpClient) {
    // Ao iniciar o serviço, tenta carregar o usuário salvo no localStorage
    const storedUser = localStorage.getItem(this.CHAVE_AUTH);
    const user = storedUser ? JSON.parse(storedUser) : null;
    
    // BehaviorSubject começa com usuário armazenado (ou null)
    this._currentUserSubject = new BehaviorSubject<any>(user);
    this.currentUser$ = this._currentUserSubject.asObservable(); // Transformado em Observable público
  }
  
  // Registro de novo usuário
  registrar(usuario: any): Observable<any> {
    // Verifica se já existe usuário com mesmo e-mail
    return this.http.get<any[]>(`${this.apiUrl}?email=${usuario.email}`).pipe(
      switchMap((res) => {
        if (res.length > 0) {
          // Se já existe, retorna erro
          return throwError(() => new Error('Email Já Cadastrado'));
        } else {
          // Se não existe, cadastra novo usuário
          return this.http.post<any>(this.apiUrl, usuario);
        }
      })
    );
  }
  // Login de usuário
  login(credenciais: any): Observable<boolean> {
    // Faz GET na API buscando usuário com email e senha fornecidos
    return this.http
      .get<any[]>(
        `${this.apiUrl}?email=${credenciais.email}&senha=${credenciais.senha}`
      )
      .pipe(
        map((usuarios) => {
          if (usuarios.length > 0) {
            // Se encontrou usuário válido
            const usuario = usuarios[0];
            localStorage.setItem(this.CHAVE_AUTH, JSON.stringify(usuario)); // Salva no localStorage
            this._currentUserSubject.next(usuario); // Atualiza estado do BehaviorSubject
            return true; // Login válido
          } else {
            return false; // Credenciais inválidas
          }
        })
      );
  }

  //  Logout de usuário
  logout() {
    localStorage.removeItem(this.CHAVE_AUTH); // Remove usuário do localStorage
    this._currentUserSubject.next(null); // Atualiza estado (sem usuário logado)
    this.router.navigate(['/home']); // Redireciona para home
  }

  // Verifica se há alguém logado
  estaLogado(): boolean {
    return !!localStorage.getItem(this.CHAVE_AUTH); // Retorna true se encontrar usuário salvo
  }

  //  Retorna dados do usuário atual
  usuarioAtual(): any {
    const storedUser = localStorage.getItem(this.CHAVE_AUTH);
    return storedUser ? JSON.parse(storedUser) : null;
  }

  //  Retorna o perfil do usuário logado (admin/usuario/null)
  public getPerfilUsuario(): 'admin' | 'usuario' | null {
    const user = this.usuarioAtual();
    return user ? user.perfil : null;
  }

  //  Verifica se usuário logado é corretor (perfil = admin)
  public isCorretor(): boolean {
    return this.estaLogado() && this.getPerfilUsuario() === 'admin';
  }
}
