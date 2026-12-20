# Avali — Sistema de Avaliação

Aplicação independente para administrar audições e avaliações da Fênix. Esta pasta foi preparada como repositório separado, derivado da versão estável **1.1.3**.

## Licença

Este projeto é distribuído sob a licença [BSD 3-Clause](LICENSE), identificador SPDX `BSD-3-Clause`.

O pedido de crédito ao projeto original e ao criador está descrito em [ATRIBUICAO.md](ATRIBUICAO.md). Ele é uma recomendação e não acrescenta condições à licença.

## Escopo deste repositório

Inclui o painel da Secretaria, audições e recepção, professores, turmas, alunos, lançamento de notas, resultados, histórico oficial, exportações e galeria.

Ficam fora deste produto: landing page institucional, Eventos, Grade pública e o módulo administrativo/publicitário de Bolsistas. A entrada `/` abre a apresentação da audição (`/audicao/`); o acesso de professor fica em `/avaliacao`.

## Requisitos e inicialização

- Node.js 24 ou superior
- npm

```powershell
npm install
Copy-Item .env.example .env
```

Edite `.env` e configure `ADMIN_PASSWORD` e `ADMIN_COOKIE_SECRET`. Depois, inicie:

```powershell
npm run build
npm start
```

A aplicação usa a porta definida por `PORT` (padrão 5008) e cria um SQLite novo em `evaluations.db` na primeira inicialização. O banco e as credenciais da instalação original não foram copiados.


## Estrutura principal

- `app.js`: servidor Express e rotas do sistema
- `src/`: regras de avaliação, persistência, autenticação e serviços
- `templates/`: telas EJS
- `svelte/`: interfaces Svelte
- `static/`: estilos, scripts e imagens usadas pelo sistema/galeria
- `tests/`: testes automatizados do sistema de avaliação

O repositório Git foi inicializado sem commit. Faça a revisão e crie o primeiro commit quando estiver pronto.

