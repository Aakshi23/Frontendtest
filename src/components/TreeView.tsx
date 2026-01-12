import React, { useState } from "react";
import "../components/StyledTreeView.css";

type TreeNode = {
  id: string;
  label: string;
  level: string;
  children?: TreeNode[];
};

const initialTree: TreeNode = {
  id: "A",
  label: "A",
  level: "Level A",
  children: [
    {
      id: "B1",
      label: "B",
      level: "Level A",
      children: [
        {
          id: "C1",
          label: "C",
          level: "Level A",
          children: [
            {
              id: "D",
              label: "D",
              level: "Level A"
            }
          ]
        }
      ]
    }
  ]
};

const TreeView: React.FC = () => {
  const [tree, setTree] = useState<TreeNode>(initialTree);

  // Recursive function to add a child node
  const addNode = (parentId: string) => {
    const name = prompt("Enter new node label");
    if (!name) return;

    const addRec = (node: TreeNode): TreeNode => {
      if (node.id === parentId) {
        const newChild: TreeNode = {
          id: Date.now().toString(),
          label: name,
          level: "Level A"
        };
        return {
          ...node,
          children: [...(node.children || []), newChild]
        };
      }
      return {
        ...node,
        children: node.children ? node.children.map(addRec) : node.children
      };
    };

    setTree(addRec(tree));
  };

  const renderNode = (node: TreeNode) => (
    <li key={node.id}>
      <div className={`node ${node.label === "A" ? "blue" : "green"}`}>
        <span className="label">{node.label}: {node.level}</span>
        <button className="add" onClick={() => addNode(node.id)}>+</button>
      </div>
      {node.children && (
        <ul>
          {node.children.map(child => renderNode(child))}
        </ul>
      )}
    </li>
  );

  return (
    <div>
      <h2>Styled Tree View</h2>
      <ul className="tree-root">
        {renderNode(tree)}
      </ul>
    </div>
  );
};

export default TreeView;
