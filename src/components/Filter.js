import React from "react";

const Filter = ({
  titleFilter,
  setTitleFilter,
  ratingFilter,
  setRatingFilter,
}) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search by title"
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
      />
      <input
        type="number"
        placeholder="Minimum rating"
        value={ratingFilter}
        min="0"
        max="5"
        onChange={(e) => setRatingFilter(Number(e.target.value))}
        style={{ marginLeft: "10px" }}
      />
    </div>
  );
};

export default Filter;
