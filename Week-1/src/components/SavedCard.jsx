import React from "react";

function SavedCard({ item, removeCourse }) {
  return (
    <div className="card">
      <h2>{item.title}</h2>
      <p>Price : ₹{item.price}</p>
      <button onClick={() => removeCourse(item.id)}>Remove</button>
    </div>
  );
}

export default React.memo(SavedCard);
