Treelo — Clone simples do Trello (React + Vite)

Descrição
Aplicação web que replica o fluxo básico do Trello: quadros com listas (colunas) e cartões, com suporte a drag-and-drop, templates de início e persistência local via localStorage.

Recursos
- Tela inicial com templates:
  - Quadro em branco
  - Kanban básico (A Fazer / Fazendo / Feito)
  - Organização de equipe (Backlog / Sprint / Revisão)
- Board com:
  - Criação/edição/exclusão de cartões
  - Arrastar cartões entre e dentro das listas
  - Reordenar listas (colunas) por drag-and-drop
  - Botão flutuante “Adicionar cartão”
- Persistência: estado salvo em localStorage

Tecnologias
- React (Vite)
- @hello-pangea/dnd (drag-and-drop)
- uuid (IDs dos cartões)
- react-router-dom (rotas)

Como executar
1. Requisitos: Node 18+ e npm
2. Instale as dependências:
   npm install
3. Inicie o servidor de desenvolvimento:
   npm run dev
4. Acesse: http://localhost:5173/

Scripts úteis
- Desenvolvimento: npm run dev
- Build: npm run build
- Preview do build: npm run preview

Estrutura (principal)
- src/
  - components/
    - Board.jsx — lógica do board e DnD
    - Column.jsx — coluna (lista)
    - CardItem.jsx — cartão
  - pages/
    - Home.jsx, home.css — tela inicial e templates
  - data/
    - initialData.js — template Kanban básico
    - templates.js — função para carregar templates
  - utils/
    - storage.js — load/save em localStorage
  - App.jsx, App.css, main.jsx, index.css

Templates pela URL
Você pode abrir um template direto pela URL:
- /board?template=blank
- /board?template=kanban-basic
- /board?template=team-org

Roadmap (ideias)
- Renomear listas/cartões inline
- Criar nova lista (+ Lista) e ordenação por teclado
- Tema claro/escuro
- Persistência por backend (ex.: Supabase/Firebase)

Contribuição
Fork, crie uma branch e envie um PR. Issues e sugestões são bem-vindas.