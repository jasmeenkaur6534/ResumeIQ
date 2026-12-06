import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container page-pad">
      <div className="panel state-box notfound">
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="btn small">Go to home</Link>
      </div>
    </div>
  );
}
