import { Link } from "react-router-dom";

function NapoleonHill() {
  return (
    <div>
      <h1>Napoleon Hill</h1>

      <p><b>Famous Book:</b> Think and Grow Rich</p>
      <p><b>Country:</b> USA</p>
      <p><b>Biography:</b> Napoleon Hill was an American self-help author known for his books on success and achievement.</p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default NapoleonHill;