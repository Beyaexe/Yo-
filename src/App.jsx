import './App.css'
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";
import BottomBar from "./components/BottomBar"; 
import Home from "./pages/Home";
import HiraganaPage from "./pages/HiraganaPage";
import KatakanaPage from "./pages/KatakanaPage"

function App() {

  useEffect(() => {
    AOS.init({ duration: 750, once: false }); // inicializa AOS
  }, []);

  return (
    <Router>
      <MainRoutes/>
    </Router>
  );
}

function MainRoutes() {
  const [selectedNivel, setSelectedNivel] = useState('home');

  const location = useLocation();

  return (
    <>
      <Routes>
        <Route path="/" element={<Home selectedNivel={selectedNivel} setSelectedNivel={setSelectedNivel}/>} />
        <Route path="/hiragana" element={<HiraganaPage />} />
        <Route path="/katakana" element={<KatakanaPage />} />
      </Routes>
      {location.pathname !== "/" && <BottomBar setSelectedNivel={setSelectedNivel}/>}
    </>
  );
}

export default App;
