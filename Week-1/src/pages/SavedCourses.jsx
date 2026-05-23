import { useMemo } from "react";
import SavedCard from "../components/SavedCard";

function SavedCourses({ savedCourses, removeCourse }) {
  const totalPrice = useMemo(() => {
    let total = 0;

    savedCourses.forEach((ele) => {
      total = total + ele.price;
    });

    return total;
  }, [savedCourses]);

  if (savedCourses.length === 0) {
    return <h1>No saved courses yet</h1>;
  }

  return (
    <div>
      <h1>Saved Courses</h1>
      <h2>Total Saved : {savedCourses.length}</h2>
      <h2>Total Price : ₹{totalPrice}</h2>
      <div className="grid">
        {savedCourses.map((item) => {
          return (
            <SavedCard key={item.id} item={item} removeCourse={removeCourse} />
          );
        })}
      </div>
    </div>
  );
}

export default SavedCourses;
