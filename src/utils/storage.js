const STORAGE_KEY = 'treelo-board-state';

export function loadBoard() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (error) {
    console.error('Erro ao carregar board:', error);
    return null;
  }
}

export function saveBoard(boardState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(boardState));
  } catch (error) {
    console.error('Erro ao salvar board:', error);
  }
}


