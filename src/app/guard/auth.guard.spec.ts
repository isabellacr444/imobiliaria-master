import { TestBed } from '@angular/core/testing'; // TestBed configura o ambiente de testes do Angular
import { RouterTestingModule } from '@angular/router/testing'; // Utilitário para testar rotas sem precisar do roteador real
import { AuthGuard } from './auth.guard';  // Guard que estamos testando
import { AuthService } from '../services/auth.service'; // Serviço que será mockado (verifica se usuário está logado)
import { Router } from '@angular/router'; // Router para capturar/espionar redirecionamentos

describe('AuthGuard', () => { // Agrupa os testes relacionados ao AuthGuard
  let guard: AuthGuard; // Variável que conterá a instância do guard
  let authServiceMock: any; // Variável para o mock do AuthService
  let router: Router; // Variável que conterá a instância do Router

  authServiceMock = {
    estaLogado: jasmine.createSpy('estaLogado'), // Cria um spy (espião) para o método estaLogado
  };

  beforeEach(() => { // Executado antes de cada teste (it)
    TestBed.configureTestingModule({ // Configura o módulo de testes
      imports: [RouterTestingModule.withRoutes([])], // Importa RouterTestingModule sem rotas reais
      providers: [
        AuthGuard, // Registra o AuthGuard para injeção
        { provide: AuthService, useValue: authServiceMock }, // Injeta o mock do AuthService
      ],
    });

    guard = TestBed.inject(AuthGuard); // Injeta a instância real do AuthGuard a partir do TestBed
    router = TestBed.inject(Router); // Injeta o Router (fornecido pelo RouterTestingModule)

    spyOn(router, 'navigate'); // Espiona o método navigate do router para verificar se foi chamado
  });

  it('deve ser criado', () => { // Teste que verifica se o guard foi instanciado
    expect(guard).toBeTruthy(); // Espera que a instância exista (truthy)
  });

  it('deve permitir a navegação se o usuário estiver logado', () => { // Caso: usuário logado
    authServiceMock.estaLogado.and.returnValue(true); // Configura o spy para retornar true (usuário logado)
    const canActivate = guard.canActivate(); // Chama canActivate do guard

    expect(canActivate).toBe(true); // Deve permitir navegação (true)
    expect(router.navigate).not.toHaveBeenCalled(); // Não deve ter chamado router.navigate (sem redirecionamento)
  });

  it('deve bloquear a navegação e redirecionar para /login se não estiver logado', () => { // Caso: usuário não logado
    authServiceMock.estaLogado.and.returnValue(false); // Configura o spy para retornar false (não logado)
    const canActivate = guard.canActivate(); // Chama canActivate do guard

    expect(canActivate).toBe(false); // Deve bloquear a navegação (false)
    expect(router.navigate).toHaveBeenCalledWith(['/login']); // Deve ter redirecionado para '/login'
  });
});
