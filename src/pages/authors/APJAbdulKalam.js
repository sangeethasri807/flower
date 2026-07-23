import { Link } from "react-router-dom";

function APJAbdulKalam() {
  return (
    <div>
      <h1>A.P.J. Abdul Kalam</h1>

      <p><b>Famous Book:</b> Wings of Fire</p>
      <p><b>Country:</b> India</p>
      <p><b>Biography:</b> Dr. A.P.J. Abdul Kalam was an Indian scientist, author, and the 11th President of India.</p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default APJAbdulKalam;