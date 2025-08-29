import { Droppable } from '@hello-pangea/dnd'
import { CardItem } from './CardItem'

export function Column({ column, cards, onAddCard, onEditCard, onDeleteCard }) {
  return (
    <div className="column">
      <div className="column-header">
        <h3>{column.title}</h3>
        <button onClick={() => onAddCard(column.id)}>+ Cartão</button>
      </div>
      <Droppable droppableId={column.id} type="CARD">
        {(provided, snapshot) => (
          <div
            className={`card-list ${snapshot.isDraggingOver ? 'drag-over' : ''}`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {cards.map((card, index) => (
              <CardItem
                key={card.id}
                card={card}
                index={index}
                onEdit={onEditCard}
                onDelete={onDeleteCard}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}


