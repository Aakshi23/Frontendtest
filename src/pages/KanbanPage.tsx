
import KanbanBoard from "../components/KanbanBoard";

export default function KanbanPage() {
  return (
    <div>
      <h2>Kanban Board</h2>
      <p>
        Add / Delete cards, move cards between columns, inline editing (double-click), and responsive layout.
      </p>
      <KanbanBoard />
    </div>
  );
}
