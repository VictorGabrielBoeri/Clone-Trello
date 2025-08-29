import { Draggable } from '@hello-pangea/dnd'

export function CardItem({ card, index, onEdit, onDelete }) {
  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided) => (
        <div
          className="card-item"
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <div className="card-content">{card.content}</div>
          <div className="card-actions">
            <button onClick={() => onEdit(card.id)}>Editar</button>
            <button onClick={() => onDelete(card.id)}>Excluir</button>
          </div>
        </div>
      )}
    </Draggable>
  )
}


