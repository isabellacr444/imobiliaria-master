# Imobiliária Prime — Escopo do Projeto

O que é o projeto?

O Imobiliária Prime é uma plataforma web desenvolvida em Angular, criada para modernizar a forma como corretores e clientes interagem no processo de compra, venda e locação de imóveis.
Trata-se de uma SPA (Single Page Application) que centraliza o cadastro de imóveis, a busca por oportunidades e o contato entre clientes interessados e corretores responsáveis.

 # Objetivo

O objetivo principal é conectar corretores e clientes em um ambiente digital simples, seguro e eficiente, permitindo que:

Corretores cadastrem, editem e gerenciem seus imóveis.

Clientes pesquisem imóveis, visualizem detalhes e manifestem interesse.

O sistema ofereça acesso personalizado por perfil (cliente ou corretor), garantindo usabilidade e segurança.
---

 # Funcionalidades por Perfil

 Público (não logado):

- Ver imóveis em destaque.

- Visualizar detalhes de imóveis.

- Criar conta de cliente.

 Cliente (logado):

- Todas as funções do público.

- Marcar imóveis de interesse.

- Consultar sua lista de interesses.

- Editar perfil.

 Corretor (logado):

- Acesso restrito via conta criada por administrador.

- Dashboard com seus anúncios.

- CRUD completo de imóveis.

- Visualizar lista de clientes interessados.

---
## Recursos do Projeto

* **Frontend:** Angular
* **Estilização:** SCSS
* **Backend simulado:** JSON Server (`db.json`)
* **Protótipo UI:** Figma
* **IDE:** VS Code
* **Documentação / Diagramas:** Mermaid (no documento abaixo)

---

## Requisitos

### Requisitos Funcionais (RF)

1. RF01 — Usuário cliente deve se registrar com e‑mail e senha.
2. RF02 — Usuários (clientes e corretores) devem efetuar login/logout.
3. RF03 — Página inicial pública deve listar imóveis em destaque.
4. RF04 — Cliente deve poder buscar imóveis por palavra-chave.
5. RF05 — Cliente deve poder marcar imóvel como “Tenho Interesse”.
6. RF06 — Cliente deve poder listar imóveis marcados como “Tenho Interesse”.
7. RF07 — Corretor deve poder criar, editar, listar e excluir seus próprios imóveis.
8. RF08 — Corretor deve poder ver a lista de clientes interessados em seus imóveis.

### Requisitos Não Funcionais (RNF)

1. RNF01 — Autenticação simples via JSON Server (simulação).
2. RNF02 — Aplicação responsiva.
3. RNF03 — Guardas de rota para proteger áreas restritas.
4. RNF04 — Boas práticas de UX: feedback visual em ações.
5. RNF05 — Estrutura clara de código Angular (módulos, serviços, guards).

---

## Modelos / Entidades

### Usuário

* `id: number`
* `nome: string`
* `email: string`
* `senha: string`
* `tipo: string` ("cliente" | "corretor")

### Imóvel

* `id: number`
* `titulo: string`
* `corretorId: number`
* `tipo: string`
* `cidade: string`
* `preco: number`
* `descricao: string`
* `imagemUrl: string`

### Interesse

* `id: number`
* `clienteId: number`
* `imovelId: number`

---

## Estrutura de Dados (db.json)

```json
{
  "usuarios": [
    { "id": 1, "nome": "Carlos Corretor", "email": "corretor@prime.com", "senha": "123", "tipo": "corretor" },
    { "id": 2, "nome": "Ana Cliente", "email": "cliente@email.com", "senha": "123", "tipo": "cliente" }
  ],
  "imoveis": [
    {
      "id": 1,
      "titulo": "Apartamento com vista para o mar",
      "corretorId": 1,
      "tipo": "Apartamento",
      "cidade": "Santos",
      "preco": 750000,
      "descricao": "Lindo apartamento com 3 quartos...",
      "imagemUrl": "url_da_imagem.jpg"
    }
  ],
  "interesses": [
    { "id": 1, "clienteId": 2, "imovelId": 1 }
  ]
}
```

---

## Estrutura de pastas sugerida (Angular)

```
/src/app
  /core
    /guards
      auth.guard.ts
      corretor.guard.ts
    /services
      auth.service.ts
      imoveis.service.ts
      notificacao.service.ts
    /models
  /views
    /public
      /home
      /busca-imoveis
    /cliente
      /meus-interesses
    /corretor
      /dashboard-imoveis
  /templates
    /components
      /navbar
      /footer
      /card-imovel
    /pipes
```

---

## Casos de Uso (resumido)

* **Registrar-se (Cliente)**: Insere dados → salvo em `usuarios` → login.
* **Login (Cliente/Corretor)**: Autentica pelo JSON Server → redireciona para rota por perfil.
* **Buscar Imóveis**: Cliente digita termo → lista filtrada.
* **Marcar Interesse**: Cliente salva em `interesses` → aparece em “Meus Interesses”.
* **Dashboard Corretor**: CRUD de imóveis, visualizar interessados.

---

## Diagramas (Mermaid)

### Fluxo: Login e Redirecionamento

```mermaid
flowchart TD
  A[Início] --> B{Login Usuário}
  B --> C[Inserir Email e Senha]
  C --> D{Validar Credenciais}
  D -- Cliente --> E[Redirecionar para Home/Meus Interesses]
  D -- Corretor --> F[Redirecionar para Dashboard de Imóveis]
  D -- Inválido --> G[Mostrar Erro e Voltar ao Login]
```

### Diagrama de Classes

```mermaid
classDiagram
  class Usuario {
    +int id
    +string nome
    +string email
    +string senha
    +string tipo
  }

  class Imovel {
    +int id
    +string titulo
    +int corretorId
    +string tipo
    +string cidade
    +double preco
    +string descricao
    +string imagemUrl
  }

  class Interesse {
    +int id
    +int clienteId
    +int imovelId
  }

  Usuario "1" -- "*" Imovel : cadastra
  Usuario "1" -- "*" Interesse : cria
  Imovel "1" -- "*" Interesse : gera
```

---

## Protótipos / Telas mínimas

1. Tela de login (cliente/corretor).
2. Tela de registro de cliente.
3. Página inicial com destaques.
4. Busca de imóveis.
5. Detalhes do imóvel.
6. Área do cliente: “Meus Interesses”.
7. Dashboard do corretor: CRUD de imóveis.

---

## Plano de Aulas / Etapas de Entrega (sugestão)

* Aula 1: Setup Angular + JSON Server + AuthService.
* Aula 2: Implementar login/logout, guards de rota.
* Aula 3: Criar componentes de busca e detalhes do imóvel.
* Aula 4: Implementar CRUD de imóveis (corretor).
* Aula 5: Implementar “Meus Interesses” (cliente).
* Aula 6: Refinar UI (Figma → Angular), testes e apresentação.

---

## Checklist de Entrega

* [ ] Autenticação (cliente/corretor)
* [ ] Página inicial e busca
* [ ] CRUD imóveis (corretor)
* [ ] Meus Interesses (cliente)
* [ ] Protótipo Figma + telas implementadas

Link do Figma :
https://www.figma.com/design/5mju7rbgMlDg6R6M25Yony/Untitled?node-id=0-1&t=tFA8wdLgC8PKXCJk-1

* [ ] Documentação e diagramas (este documento)
