import { useState } from "react";
import { countDescendants } from "../utils/categoryTree";
import "./CategoryTree.css";

function TreeNode({ category }) {
  const [expanded, setExpanded] = useState(true);

  const hasChildren = category.children && category.children.length > 0;

  return (
    <div className="tree-node">
      <div className="node-content">
        {hasChildren && (
          <button
            className="expand-button"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "-" : "+"}
          </button>
        )}

        {!hasChildren && <span className="empty-space"></span>}

        <span className="category-name">
          {category.name}
        </span>

        {hasChildren && (
          <span className="child-count">
            ({countDescendants(category)} descendentes)
          </span>
        )}
      </div>

      {expanded && hasChildren && (
        <div className="children">
          {category.children.map((child) => (
            <TreeNode
              key={child.id}
              category={child}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function CategoryTree({ categories }) {
  return (
    <div className="tree-container">
      {categories.map((category) => (
        <TreeNode
          key={category.id}
          category={category}
        />
      ))}
    </div>
  );
}