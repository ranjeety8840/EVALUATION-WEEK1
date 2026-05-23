import React from "react";
import { Link } from "react-router-dom";

function CourseCard({ item, saveCourse, savedCourses }) {
  const alreadySaved = savedCourses.find((ele) => ele.id === item.id);

  return (
    <div className="card">
      <h2>{item.title}</h2>
      <p>Category : {item.category}</p>
      <p>Duration : {item.duration}</p>
      <p>Level : {item.level}</p>
      <p>Price : ₹{item.price}</p>
      <Link to={`/courses/${item.id}`}>
        <button>View Details</button>
      </Link>
      <button onClick={() => saveCourse(item)} disabled={alreadySaved}>
        {alreadySaved ? "Saved" : "Save Course"}
      </button>
    </div>
  );
}

export default React.memo(CourseCard);
