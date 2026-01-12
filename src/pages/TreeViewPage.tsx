import React from "react";
import TreeView from "../components/TreeView.tsx";

export default function TreeViewPage() {
  return (
    <div>
      <h2>Tree View Component</h2>
      <p>This is a styled hierarchical tree with expandable nodes and color-coded levels.</p>
      <TreeView />
    </div>
  );
}
