import Choice from './Choice';
import {sortChoices } from '../game';

const Choices = ({ hiraganaState, onChoiceClick }) => {

  const choices = sortChoices(hiraganaState)

  return (
    <div className="container-fluid d-flex flex-column align-items-center justify-content-center text-center">
        <div className="row w-100 justify-content-center g-4">
        {choices.map((text) =>(
          <Choice key={text} text={text} onClick={onChoiceClick}/>
        ))}
        </div>
    </div>
   
  );
};

export default Choices;
