import "./Choice.css";

const Choice = ({ text, onClick }) => {
  return (
    <div className="col-6 col-md-3">
        <div className="choice" onClick={() => onClick(text)}>
            {text}
        </div>
    </div>

  );
};

export default Choice;
