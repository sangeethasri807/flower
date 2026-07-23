import { Link } from "react-router-dom";

function About() {
  return (
    <div>
      <h1>About</h1>

      <p>
        Welcome to our Online Book Store. Here you can explore books,
        authors, and learn about popular literature.
      </p>

      <Link to="/">Home</Link>

      <br /><br />

      <Link to="/books">Books</Link>
    </div>
  );
}

export default About;