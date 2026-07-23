import { Link } from "react-router-dom";

function HectorGarcia() {
  return (
    <div>
      <h1>Hector Garcia</h1>

      <p><b>Famous Book:</b> Ikigai</p>
      <p><b>Country:</b> Spain</p>
      <p><b>Biography:</b> Hector Garcia is a Spanish author known for writing about Japanese culture and happiness.</p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default HectorGarcia;