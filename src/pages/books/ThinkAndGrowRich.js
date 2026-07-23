import { Link } from "react-router-dom";

function ThinkAndGrowRich() {
  return (
    <div>
      <h1>Think and Grow Rich</h1>

      <p><b>Author:</b> Napoleon Hill</p>
      <p><b>Genre:</b> Self Help</p>
      <p><b>Description:</b> A classic book about success, wealth, and positive thinking.</p>

      <br />

      <Link to="/books">Back to Books</Link>

      <br /><br />

      <Link to="/books/wings-of-fire">← Previous</Link>

      {" | "}

      <Link to="/books/atomic-habits">Next →</Link>
    </div>
  );
}

export default ThinkAndGrowRich;