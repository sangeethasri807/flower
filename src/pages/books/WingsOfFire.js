import { Link } from "react-router-dom";

function WingsOfFire() {
  return (
    <div>
      <h1>Wings of Fire</h1>

      <p><b>Author:</b> A.P.J. Abdul Kalam</p>
      <p><b>Genre:</b> Biography</p>
      <p><b>Description:</b> The inspiring autobiography of Dr. A.P.J. Abdul Kalam.</p>

      <br />

      <Link to="/books">Back to Books</Link>

      <br /><br />

      <Link to="/books/ikigai">← Previous</Link>

      {" | "}

      <Link to="/books/think-and-grow-rich">Next →</Link>
    </div>
  );
}

export default WingsOfFire;