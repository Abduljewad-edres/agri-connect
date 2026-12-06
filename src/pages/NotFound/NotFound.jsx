import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="notfound-page">
      <div className="notfound-content">
        <div className="notfound-emoji">🌾</div>
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <div className="flex-center gap-2 mt-3">
          <Link to="/" className="btn btn-primary btn-lg">Go to Home</Link>
          <Link to="/products" className="btn btn-outline btn-lg">Browse Products</Link>
        </div>
      </div>
    </div>
  );
}
