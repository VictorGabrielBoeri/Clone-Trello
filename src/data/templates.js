import { initialBoard as kanbanBasic } from './initialData'

export function getBoardTemplate(templateId) {
  switch (templateId) {
    case 'kanban-basic':
      return kanbanBasic
    case 'team-org':
      return {
        columns: {
          'column-backlog': { id: 'column-backlog', title: 'Backlog', cardIds: [] },
          'column-sprint': { id: 'column-sprint', title: 'Sprint', cardIds: [] },
          'column-review': { id: 'column-review', title: 'Revisão', cardIds: [] },
        },
        cards: {},
        columnOrder: ['column-backlog', 'column-sprint', 'column-review'],
      }
    case 'blank':
    default:
      return { columns: {}, cards: {}, columnOrder: [] }
  }
}


