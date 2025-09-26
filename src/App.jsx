import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";
import BottomBar from "./components/BottomBar"; 
import Home from "./pages/Home";
import HiraganaPage from "./pages/HiraganaPage";


function App() {

  useEffect(() => {
    AOS.init({ duration: 750, once: true }); // inicializa AOS
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hiragana" element={<HiraganaPage />} />
      </Routes>
      <BottomBar/>
    </Router>
  );
}

export default App;
