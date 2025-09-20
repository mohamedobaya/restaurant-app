import React from "react";

export default function Filter(props) {
  const { categories, handleSelectedCategory } = props;
  return (
    <div className="filter my-5">
      <input
        onClick={() => handleSelectedCategory(0)}
        className="btn filter-reset"
        type="radio"
        name="metaframeworks"
        aria-label="All"
      />
      {categories.map((c) => (
        <input
          key={c.id}
          onClick={() => handleSelectedCategory(c.id)}
          className="btn"
          type="radio"
          name="metaframeworks"
          aria-label={c.name}
        />
      ))}
    </div>
  );
}
