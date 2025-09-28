import { Link } from "react-router-dom";
import '../components/css/BottomBar.css';

export default function BottomBar({setSelectedNivel}) {
  return (
    <div className="bottom-bar">
      <Link
        to="/"
        className="home-link"
        state={{ fromBottomBar: true }}
        onClick={() => setSelectedNivel('options')}
      >
        🏠 Home
      </Link>
    </div>
  );
}
