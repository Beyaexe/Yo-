import Choice from './Choice';
import {sortChoices } from '../game';

const Choices = ({ hiraganaState, onChoiceClick }) => {

  const choices = sortChoices(hiraganaState)

  return (
    <div className="container-fluid d-flex flex-column align-items-center justify-content-center text-center">
        <div className="row w-100 justify-content-center g-4">
        {choices.map((c, index) => (
          <Choice
            key={`${index}-${hiraganaState.keyAtual}-${c}`} // essa key única é só para forçar o AOS reanimar, mesmo sendo igual a opção.
            text={c}
            onClick={onChoiceClick}
          />
        ))}
        </div>
    </div>
   
  );
};

export default Choices;
