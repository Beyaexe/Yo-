import "@/components/css/HomePageCss/Home.css"
import HomeCloud from "../components/HomePage/HomeCloud";
import CustomButton from "../components/HomePage/CustomButton";
import LinkComponent from "../components/HomePage/LinkComponent";
import ArrowBack from "../components/HomePage/ArrowBack"

export default function Home({ selectedNivel, setSelectedNivel }) {
    const hiraganaOptions = [
      { text: "Hiragana", to: "/hiragana" },
      { text: "Tenten e Maru", to: "/hiragana" },
      { text: "Hiragana, Tenten e Maru", to: "/hiragana" }
    ];
    const katakanaOptions = [
      { text: "Katakana", to: "/hiragana" },
      { text: "Tenten e Maru", to: "/hiragana" },
      { text: "Katakana, Tenten e Maru", to: "/hiragana" }
    ];
  return (
    <>
      <div className="homePage d-flex flex-column align-items-center justify-content-center vh-100 text-center gap-2">
        <HomeCloud />

        {selectedNivel === 'home' ? ( //Home Jogar
          <CustomButton
            text="Jogar!"
            onClick={() => setSelectedNivel('options')}
            dataaos="flip-left"
            dataaosduration="700"
            dataaosdelay="400"
          />
        ) : selectedNivel === 'options' ? ( 
          //Opções
          <>
            <CustomButton
              text="Hiragana"
              onClick={() => setSelectedNivel('hiragana')}
              dataaos="flip-left"
              dataaosduration="700"
              dataaosdelay="400"
            />
            <CustomButton
              text="Katakana"
              onClick={() => setSelectedNivel('katakana')}
              dataaos="flip-left"
              dataaosduration="800"
              dataaosdelay="600"
            />
            <CustomButton
              text="Kanji"
              onClick={() => null}
              dataaos="flip-left"
              dataaosduration="900"
              dataaosdelay="800"
              disabled
            />
          </>
        
          //Sub Opções
        ) : selectedNivel === 'hiragana' ? (
          <>        
          <ArrowBack onClick={() => setSelectedNivel('options')}/>
          {hiraganaOptions.map((opt, i) => (
            <LinkComponent
              key={i}
              to={opt.to}
              text={opt.text}
              dataaos="flip-left"
              dataaosduration="700"
              dataaosdelay="400"
            />
          ))}
          <p className="subTitle" data-aos="fade-left" data-aos-duration="400">Qual você vai encarar?</p>
          </>  
          ) : selectedNivel === 'katakana' ? (
          <>        
          <ArrowBack onClick={() => setSelectedNivel('options')}/>
          {katakanaOptions.map((opt, i) => (
            <LinkComponent
              key={i}
              to={opt.to}
              text={opt.text}
              dataaos="flip-left"
              dataaosduration="700"
              dataaosdelay="400"
            />
          ))}
          <p className="subTitle" data-aos="fade-left" data-aos-duration="400">Qual você vai encarar?</p>
          </>  
         ) : selectedNivel === 'kanji' ? (  
          <>  
          </>
        ) : null}
      </div>
    </>
  );
}

