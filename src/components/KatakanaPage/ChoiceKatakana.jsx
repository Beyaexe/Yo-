import "@/components/css/KatakanaPageCss/ChoiceKatakana.css"

const Choice = ({ text, onClick }) => {
  
  return (
    <div className="col-6">
      <div className="choiceKatakana" onClick={() => onClick(text)} data-aos="flip-left" data-aos-easing="ease-out-cubic" data-aos-duration="300">
        {text}
      </div>
    </div>
  );
};


export default Choice;
