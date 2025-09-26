import { Link } from "react-router-dom";
import "../components/css/Home.css"


export default function Home() {
  
  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100 text-center bg-light">
      <h1 className="mb-5 fw-bold">Bem-vindo(a) ao Yo!</h1>
      <nav className="d-flex flex-column gap-3 w-100 px-5" style={{ maxWidth: "400px" }}>
        <Link 
          to="/hiragana" 
          className="w-100 py-3 rounded-4 shadow-sm text-decoration-none text-dark fw-semibold bg-white hover-scale"
        >
          Hiragana
        </Link>
        <Link 
          to="/katakana" 
          className="w-100 py-3 rounded-4 shadow-sm text-decoration-none text-dark fw-semibold bg-white hover-scale"
        >
          Katakana
        </Link>
        <Link 
          to="/kanji" 
          className="w-100 py-3 rounded-4 shadow-sm text-decoration-none text-dark fw-semibold bg-white hover-scale"
          disabled="true"
        >
          Kanji
        </Link>
      </nav>
    </div>
  );
}
