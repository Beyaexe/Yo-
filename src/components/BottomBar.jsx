import { Link } from "react-router-dom";
import '../components/css/BottomBar.css';

export default function BottomBar() {
  return (
    <div className="bottom-bar">
      <Link to="/" className="home-link">🏠 Home</Link>
    </div>
  );
}
