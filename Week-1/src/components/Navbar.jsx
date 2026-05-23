import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="navbar">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/courses">Courses</NavLink>
      <NavLink to="/saved">Saved Courses</NavLink>
      <NavLink to="/about">About</NavLink>
      <button onClick={toggleTheme}>
        {theme === "light" ? "Switch To Dark" : "Switch To Light"}
      </button>
    </div>
  );
}

export default Navbar;
