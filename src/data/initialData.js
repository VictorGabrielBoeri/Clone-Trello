export const initialBoard = {
  columns: {
    'column-todo': { id: 'column-todo', title: 'A Fazer', cardIds: ['card-1', 'card-2'] },
    'column-doing': { id: 'column-doing', title: 'Fazendo', cardIds: ['card-3'] },
    'column-done': { id: 'column-done', title: 'Feito', cardIds: [] },
  },
  cards: {
    'card-1': { id: 'card-1', content: 'Configurar projeto' },
    'card-2': { id: 'card-2', content: 'Criar componentes básicos' },
    'card-3': { id: 'card-3', content: 'Implementar Drag and Drop' },
  },
  columnOrder: ['column-todo', 'column-doing', 'column-done'],
};


