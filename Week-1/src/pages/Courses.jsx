import { useMemo, useRef, useState } from "react";
import coursesData from "../data/coursesData";
import CourseCard from "../components/CourseCard";

function Courses({ saveCourse, savedCourses }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const inputRef = useRef();

  function focusInput() {
    inputRef.current.focus();
  }

  const filteredCourses = useMemo(() => {
    let newData = coursesData;

    if (category !== "All") {
      newData = newData.filter((ele) => {
        return ele.category === category;
      });
    }
    newData = newData.filter((ele) => {
      return ele.title.toLowerCase().includes(search.toLowerCase());
    });

    return newData;
  }, [search, category]);

  return (
    <div>
      <h1>Courses Page</h1>

      <input
        ref={inputRef}
        type="text"
        placeholder="Search Course"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={focusInput}>Focus Search</button>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All</option>
        <option value="Frontend">Frontend</option>
        <option value="Backend">Backend</option>
        <option value="AI">AI</option>
        <option value="Data">Data</option>
      </select>
      <h3>Showing {filteredCourses.length} courses</h3>
      <div className="grid">
        {filteredCourses.map((item) => {
          return (
            <CourseCard
              key={item.id}
              item={item}
              saveCourse={saveCourse}
              savedCourses={savedCourses}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Courses;
