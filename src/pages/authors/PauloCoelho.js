import { Link } from "react-router-dom";

function PauloCoelho() {
  return (
    <div>
      <h1>Paulo Coelho</h1>

      <p><b>Famous Book:</b> The Alchemist</p>
      <p><b>Country:</b> Brazil</p>
      <p><b>Biography:</b> Paulo Coelho is a Brazilian novelist best known for his inspirational books.</p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default PauloCoelho;