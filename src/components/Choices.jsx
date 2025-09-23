import Choice from './Choice';
import { hiragana, sortChoices } from '../game';

const Choices = ({ hiragana, onChoiceClick }) => {

  const choices = sortChoices(hiragana)
  return (
    <div className="container-fluid d-flex flex-column align-items-center justify-content-center text-center">
        <div className="row w-100 justify-content-center g-4">
        <Choice text="KU" onClick={onChoiceClick} />
        <Choice text="KI" onClick={onChoiceClick} />
        <Choice text="KE" onClick={onChoiceClick} />
        <Choice text="KA" onClick={onChoiceClick} />
        </div>
    </div>
   
  );
};

export default Choices;
