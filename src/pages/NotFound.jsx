
import { Link } from "react-router-dom";
import { AlertCircle } from "lucide-react";

function NotFound() {
  return (
    <main className="not-found">
      <AlertCircle size={65} />
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>Sorry! The page you are looking for doesn't exist.</p>

      <Link to="/" className="continue-button">
        Back to Home
      </Link>
    </main>
  );
}

export default NotFound;
