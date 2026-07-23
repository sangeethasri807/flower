import { Link } from "react-router-dom";

function RobertKiyosaki() {
  return (
    <div>
      <h1>Robert Kiyosaki</h1>

      <p><b>Famous Book:</b> Rich Dad Poor Dad</p>
      <p><b>Country:</b> USA</p>
      <p><b>Biography:</b> Robert Kiyosaki is an entrepreneur and author who teaches financial education.</p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default RobertKiyosaki;