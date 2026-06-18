# Agroplay — Frontend Angular

Interface web do sistema **Agroplay** desenvolvida para o teste técnico da **Agrotis Agroinformática S/A**, integrando com a API REST do backend Spring Boot.

---

## Tecnologias

| Tecnologia | Versão |
|---|---|
| Angular | 20 |
| Angular Material | 20 |
| TypeScript | 5.9 |
| RxJS | 7.8 |
| Zone.js | 0.15 |
| Node.js | 18+ |

---

## Pré-requisitos

- **Node.js** 18 ou superior
- **npm** 9 ou superior
- **Angular CLI** 20: `npm install -g @angular/cli`
- **Backend** rodando em `http://localhost:8080` (ver [README do backend](../agroplay/README.md))

---

## Instalação

```bash
cd unifacear/agroplay-angular
npm install
```

---

## Executar em desenvolvimento

```bash
npm start
# ou
ng serve
```

Acesse: [http://localhost:4200](http://localhost:4200)

O servidor reinicia automaticamente ao detectar alterações nos arquivos.

---

## Build para produção

```bash
npm run build
```

Os artefatos serão gerados em `dist/agroplay-angular/`.

---

## Estrutura do projeto

```
src/
└── app/
    ├── models/
    │   └── produtor.model.ts          # Interfaces: Produtor, Propriedade, Laboratorio, ProdutorRequest
    ├── services/
    │   ├── produtor.service.ts        # CRUD completo — GET, POST, PUT, DELETE /produtor
    │   ├── laboratorio.service.ts     # GET /laboratorio
    │   └── propriedade.service.ts     # GET /propriedade
    ├── pages/
    │   ├── lista-produtores/          # Tela principal com tabela, busca e paginação
    │   └── formulario-produtor/       # Formulário de criação e edição
    └── shared/
        ├── modal-observacoes/         # Modal para exibir observações completas
        └── modal-propriedades/        # Modal para listar propriedades vinculadas
```

---

## Funcionalidades

### Lista de Produtores (`/produtores`)

- Tabela com colunas: Código, Nome, Data Inicial, Data Final, Propriedade(s), Laboratório, Observações, Ações
- **Paginação** de 7 registros por página com controles de navegação
- **Busca** por Código ou Nome (barra expansível no canto superior direito)
- Coluna **Propriedade(s)**: exibe o nome quando há apenas uma; abre modal com a lista completa quando há mais de uma
- Coluna **Obs.**: abre modal com o texto completo das observações
- Menu de ações (⋮): **Editar** (navega para o formulário) e **Excluir** (remove do banco com notificação)
- Notificação de sucesso/erro via snackbar no canto inferior direito ao excluir

### Formulário de Produtor (`/produtores/novo` e `/produtores/:id/editar`)

- Funciona nos modos **criação** e **edição** (detectado automaticamente pelo parâmetro `:id` na rota)
- Campos: Nome, Observações, Data Inicial, Data Final, Laboratório (select), Propriedade(s) (multi-select com chips)
- **Validação de datas**: o datepicker de Data Final tem `[min]` vinculado à Data Inicial, impedindo seleção de data anterior
- Ao alterar a Data Inicial, a Data Final é limpa automaticamente caso seja anterior
- Ao salvar com sucesso, retorna para a lista com notificação

---

## Rotas

| Rota | Componente | Descrição |
|---|---|---|
| `/` | — | Redireciona para `/produtores` |
| `/produtores` | `ListaProdutoresComponent` | Lista todos os produtores |
| `/produtores/novo` | `FormularioProdutorComponent` | Cria novo produtor |
| `/produtores/:id/editar` | `FormularioProdutorComponent` | Edita produtor existente |

Todas as rotas usam `loadComponent` (lazy loading) — o bundle da página é carregado apenas quando acessado.

---

## Integração com o backend

Todos os serviços apontam para `http://localhost:8080`. Para alterar o endereço, edite a propriedade `url` em cada service:

```
src/app/services/produtor.service.ts    → 'http://localhost:8080/produtor'
src/app/services/laboratorio.service.ts → 'http://localhost:8080/laboratorio'
src/app/services/propriedade.service.ts → 'http://localhost:8080/propriedade'
```

O backend precisa estar com CORS configurado para aceitar `http://localhost:4200` (já configurado via `CorsConfig.java`).

---

## Decisões técnicas

| Decisão | Motivo |
|---|---|
| Componentes standalone | Padrão do Angular 17+, elimina a necessidade de NgModules |
| Signals + `computed()` | Reatividade granular sem Subject/BehaviorSubject |
| `@for` / `@if` (controle de fluxo nativo) | Melhor integração com Signals vs `*ngFor`/`*ngIf` |
| `provideAnimations()` síncrono | Garante inicialização correta dos componentes do Angular Material no primeiro render |
| Lazy loading de rotas | `loadComponent` em todas as rotas reduz o bundle inicial |
| `MatDialog` para modais | Observações e lista de propriedades abrem em overlay sem navegação de rota |
| `MatSnackBar` para notificações | Feedback visual de sucesso/erro ao realizar operações |
