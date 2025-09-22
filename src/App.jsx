import './App.css'
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Petals from "./components/Petals"
import BackgroundElements from "./components/BackgroundElements";
import Hiragana from "./components/Hiragana";
import Choices from "./components/Choices";
import Score from "./components/Score";


function App() {

   useEffect(() => {
    AOS.init({
      duration: 500,
      once: true,
    });
  }, []);
  
  return (
    <div className="container-fluid h-100 d-flex flex-column align-items-center justify-content-center text-center">
      <Petals/>
      <BackgroundElements/>
      <Hiragana/>
      <Score/>
      <Choices/>
    </div>
  )
}

export default App
