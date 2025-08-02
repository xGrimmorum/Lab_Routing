import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Welcome to the Home Page!</h2>
      <nav>
        <Link to="/about">About Us</Link> |{" "}
        <Link to="/contact">Contact Us</Link>
      </nav>
    </div>
  );
}

export default Home;
