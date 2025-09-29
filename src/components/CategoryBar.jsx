import React from "react";

function CategoryBar({ categories, setCategory }) {
  return (
    <div className="category-bar">
      {categories.map((cat) => (
        <button key={cat} onClick={() => setCategory(cat)}>
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryBar;
