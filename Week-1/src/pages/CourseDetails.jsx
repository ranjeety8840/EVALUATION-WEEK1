import { Link, useParams } from "react-router-dom";
import coursesData from "../data/coursesData";

function CourseDetails({ saveCourse }) {
  const { courseId } = useParams();

  const singleCourse = coursesData.find((ele) => {
    return ele.id === Number(courseId);
  });

  if (!singleCourse) {
    return <h1>Course not found</h1>;
  }

  return (
    <div>
      <h1>{singleCourse.title}</h1>
      <p>Category : {singleCourse.category}</p>
      <p>Duration : {singleCourse.duration}</p>
      <p>Level : {singleCourse.level}</p>
      <p>Price : ₹{singleCourse.price}</p>
      <p>{singleCourse.description}</p>
      <button onClick={() => saveCourse(singleCourse)}>Save Course</button>
      <br />
      <br />
      <Link to="/courses">
        <button>Back To Courses</button>
      </Link>
    </div>
  );
}

export default CourseDetails;
