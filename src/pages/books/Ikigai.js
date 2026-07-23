import { Link } from "react-router-dom";

function Ikigai() {
  return (
    <div>
      <h1>Ikigai</h1>

      <p><b>Author:</b> Hector Garcia</p>
      <p><b>Genre:</b> Self Help</p>
      <p><b>Description:</b> A book about finding purpose and living a happy life.</p>

      <br />

      <Link to="/books">Back to Books</Link>

      <br /><br />

      <Link to="/books/rich-dad-poor-dad">← Previous</Link>

      {" | "}

      <Link to="/books/wings-of-fire">Next →</Link>
    </div>
  );
}

export default Ikigai;