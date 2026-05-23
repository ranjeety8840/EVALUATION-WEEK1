import { useCallback, useContext, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import SavedCourses from "./pages/SavedCourses";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import ThemeContextProvider, { ThemeContext } from "./context/ThemeContext";

function AppContent() {
  const [savedCourses, setSavedCourses] = useState([]);
  const { theme } = useContext(ThemeContext);

  const saveCourse = useCallback(
    (course) => {
      const alreadyExist = savedCourses.find((ele) => {
        return ele.id === course.id;
      });
      if (alreadyExist) {
        alert("Course already saved");
        return;
      }
      setSavedCourses([...savedCourses, course]);
    },
    [savedCourses],
  );

  const removeCourse = useCallback(
    (id) => {
      const updatedData = savedCourses.filter((ele) => {
        return ele.id !== id;
      });
      setSavedCourses(updatedData);
    },
    [savedCourses],
  );

  return (
    <div className={theme}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/courses"
            element={
              <Courses saveCourse={saveCourse} savedCourses={savedCourses} />
            }
          />
          <Route
            path="/courses/:courseId"
            element={<CourseDetails saveCourse={saveCourse} />}
          />
          <Route
            path="/saved"
            element={
              <SavedCourses
                savedCourses={savedCourses}
                removeCourse={removeCourse}
              />
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

function App() {
  return (
    <ThemeContextProvider>
      <AppContent />
    </ThemeContextProvider>
  );
}

export default App;
