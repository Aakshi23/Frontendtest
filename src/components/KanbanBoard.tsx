import React, { useState } from "react";

export type Card = { id: string; title: string };
export type Column = { id: string; title: string; cards: Card[] };

const initialColumns: Column[] = [
  { id: "todo", title: "Todo", cards: [{ id: "1", title: "Create initial project plan" }] },
  { id: "progress", title: "In Progress", cards: [{ id: "2", title: "Implement authentication" }] },
  { id: "done", title: "Done", cards: [{ id: "3", title: "Organize repository" }] }
];

const KanbanBoard: React.FC = () => {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<string>("");

  const addCard = (colId: string) => {
    const title = prompt("Enter card title");
    if (!title) return;
    setColumns(cols =>
      cols.map(c => (c.id === colId ? { ...c, cards: [...c.cards, { id: Date.now().toString(), title }] } : c))
    );
  };

  const deleteCard = (colId: string, cardId: string) => {
    setColumns(cols =>
      cols.map(c => (c.id === colId ? { ...c, cards: c.cards.filter(card => card.id !== cardId) } : c))
    );
  };

  const moveCard = (fromCol: string, toCol: string, card: Card) => {
    setColumns(cols =>
      cols.map(c => {
        if (c.id === fromCol) return { ...c, cards: c.cards.filter(x => x.id !== card.id) };
        if (c.id === toCol) return { ...c, cards: [...c.cards, card] };
        return c;
      })
    );
  };

  const startEdit = (card: Card) => {
    setEditingCardId(card.id);
    setEditValue(card.title);
  };

  const saveEdit = (colId: string, cardId: string) => {
    setColumns(cols =>
      cols.map(c =>
        c.id === colId
          ? {
              ...c,
              cards: c.cards.map(card => (card.id === cardId ? { ...card, title: editValue } : card))
            }
          : c
      )
    );
    setEditingCardId(null);
    setEditValue("");
  };

  return (
    <div className="kanban-board">
      {columns.map(col => (
        <div key={col.id} className="column">
          <div className="column-header">
            <h3>{col.title}</h3>
            <button className="add" onClick={() => addCard(col.id)}>+ Add Card</button>
          </div>
          {col.cards.map(card => (
            <div key={card.id} className="card">
              {editingCardId === card.id ? (
                <>
                  <input value={editValue} onChange={e => setEditValue(e.target.value)} />
                  <button className="add" onClick={() => saveEdit(col.id, card.id)}>Save</button>
                  <button className="delete" onClick={() => setEditingCardId(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <span onDoubleClick={() => startEdit(card)}>{card.title}</span>
                  <div className="card-actions">
                    <button className="delete" onClick={() => deleteCard(col.id, card.id)}>Delete</button>
                    {columns.filter(c => c.id !== col.id).map(c => (
                      <button key={c.id} onClick={() => moveCard(col.id, c.id, card)}>
                        Move to {c.title}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;
