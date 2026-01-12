import React from "react";
import TreeViewPage from "./pages/TreeViewPage";
import KanbanPage from "./pages/KanbanPage";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Frontend Developer Test</h1>
      <TreeViewPage />
      <hr style={{ margin: "24px 0" }} />
      <KanbanPage />
    </div>
  );
}
