import { Link } from "react-router-dom";
import "@/components/css/HomePageCss/Home.css"
import HomeCloud from "../components/HomePage/HomeCloud";


export default function Home() {
  const isDisabled = true;
  return (
    <>
    <div className="homePage d-flex flex-column align-items-center justify-content-center vh-100 text-center">
      <HomeCloud/>
      <h1 className="mb-5 fw-bold">Bem-vindo(a) ao <span>Yo!</span></h1>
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
          className={`w-100 py-3 rounded-4 shadow-sm text-decoration-none fw-semibold ${isDisabled ? "bg-secondary text-light disabled-link" : "bg-white text-dark hover-scale"}`}
          onClick={e => isDisabled && e.preventDefault()}
        >
          Kanji
        </Link>

      </nav>
    </div>
    </>
  );
}
