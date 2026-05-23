import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Mini Course Dashboard</h1>
      <p>Learn Frontend, Backend, AI and Data Courses.</p>
      <Link to="/courses">
        <button>Explore Courses</button>
      </Link>
    </div>
  );
}

export default Home;
