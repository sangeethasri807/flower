import { Link } from "react-router-dom";

function JamesClear() {
  return (
    <div>
      <h1>James Clear</h1>

      <p><b>Famous Book:</b> Atomic Habits</p>
      <p><b>Country:</b> USA</p>
      <p><b>Biography:</b> James Clear is a bestselling author who writes about habits, productivity, and self-improvement.</p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default JamesClear;