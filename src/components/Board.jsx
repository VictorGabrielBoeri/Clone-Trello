import { useEffect, useMemo, useState } from 'react'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { v4 as uuidv4 } from 'uuid'
import { Column } from './Column'
import { initialBoard } from '../data/initialData'
import { getBoardTemplate } from '../data/templates'
import { useSearchParams } from 'react-router-dom'
import { loadBoard, saveBoard } from '../utils/storage'

export function Board() {
  const [search] = useSearchParams()
  const template = search.get('template') || 'blank'
  const [board, setBoard] = useState(() => getBoardTemplate(template))

  useEffect(() => {
    saveBoard(board)
  }, [board])

  useEffect(() => {
    setBoard(getBoardTemplate(template))
  }, [template])

  const columnsArray = useMemo(
    () => board.columnOrder.map((columnId) => board.columns[columnId]),
    [board]
  )

  function handleAddCard(columnId) {
    const content = prompt('Descrição do cartão:')
    if (!content) return
    const newId = `card-${uuidv4()}`
    const newCard = { id: newId, content }
    setBoard((prev) => {
      return {
        ...prev,
        cards: { ...prev.cards, [newId]: newCard },
        columns: {
          ...prev.columns,
          [columnId]: {
            ...prev.columns[columnId],
            cardIds: [...prev.columns[columnId].cardIds, newId],
          },
        },
      }
    })
  }

  function handleAddCardGlobal() {
    // Garante que exista ao menos uma coluna
    let targetColumnId = board.columnOrder[0]
    if (!targetColumnId) {
      const newColumnId = `column-${uuidv4()}`
      const newColumn = { id: newColumnId, title: 'Nova lista', cardIds: [] }
      setBoard((prev) => ({
        ...prev,
        columns: { ...prev.columns, [newColumnId]: newColumn },
        columnOrder: [newColumnId],
      }))
      targetColumnId = newColumnId
    }
    // Pequeno delay para o setState acima refletir antes de adicionar o cartão
    setTimeout(() => handleAddCard(targetColumnId), 0)
  }

  function handleEditCard(cardId) {
    const current = board.cards[cardId]
    const content = prompt('Editar cartão:', current.content)
    if (content == null) return
    setBoard((prev) => ({
      ...prev,
      cards: { ...prev.cards, [cardId]: { ...current, content } },
    }))
  }

  function handleDeleteCard(cardId) {
    setBoard((prev) => {
      const { [cardId]: _, ...restCards } = prev.cards
      const newColumns = Object.fromEntries(
        Object.entries(prev.columns).map(([cid, col]) => [
          cid,
          { ...col, cardIds: col.cardIds.filter((id) => id !== cardId) },
        ])
      )
      return { ...prev, cards: restCards, columns: newColumns }
    })
  }

  function onDragEnd(result) {
    const { destination, source, draggableId, type } = result
    if (!destination) return
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    )
      return

    if (type === 'COLUMN') {
      const newOrder = Array.from(board.columnOrder)
      newOrder.splice(source.index, 1)
      newOrder.splice(destination.index, 0, draggableId)
      setBoard((prev) => ({ ...prev, columnOrder: newOrder }))
      return
    }

    const start = board.columns[source.droppableId]
    const finish = board.columns[destination.droppableId]

    if (start === finish) {
      const newCardIds = Array.from(start.cardIds)
      newCardIds.splice(source.index, 1)
      newCardIds.splice(destination.index, 0, draggableId)
      const newColumn = { ...start, cardIds: newCardIds }
      setBoard((prev) => ({
        ...prev,
        columns: { ...prev.columns, [newColumn.id]: newColumn },
      }))
      return
    }

    const startCardIds = Array.from(start.cardIds)
    startCardIds.splice(source.index, 1)
    const newStart = { ...start, cardIds: startCardIds }

    const finishCardIds = Array.from(finish.cardIds)
    finishCardIds.splice(destination.index, 0, draggableId)
    const newFinish = { ...finish, cardIds: finishCardIds }

    setBoard((prev) => ({
      ...prev,
      columns: {
        ...prev.columns,
        [newStart.id]: newStart,
        [newFinish.id]: newFinish,
      },
    }))
  }

  return (
    <div className="board-page">
      <div className="board-toolbar">
        <div className="board-title">
          {template === 'kanban-basic' ? 'Kanban básico' : 'Quadro'}
        </div>
        <div className="board-stats">
          <span className="chip">{Object.keys(board.cards).length} cartões</span>
          <span className="chip">{board.columnOrder.length} listas</span>
        </div>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="board" direction="horizontal" type="COLUMN">
          {(provided) => (
            <div className="board" ref={provided.innerRef} {...provided.droppableProps}>
              {columnsArray.map((column, index) => {
                const cards = column.cardIds.map((id) => board.cards[id])
                return (
                  <Draggable draggableId={column.id} index={index} key={column.id}>
                    {(dragProvided) => (
                      <div
                        className="column-wrapper"
                        data-index={index}
                        ref={dragProvided.innerRef}
                        {...dragProvided.draggableProps}
                      >
                        <div {...dragProvided.dragHandleProps}>
                          <Column
                            column={column}
                            cards={cards}
                            onAddCard={handleAddCard}
                            onEditCard={handleEditCard}
                            onDeleteCard={handleDeleteCard}
                          />
                        </div>
                      </div>
                    )}
                  </Draggable>
                )
              })}
              {provided.placeholder}
              <button className="fab-add-card" onClick={handleAddCardGlobal}>+ Adicionar cartão</button>
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  )
}


