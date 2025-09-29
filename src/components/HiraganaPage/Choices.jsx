import { useState, useEffect } from 'react';
import Choice from './Choice';
import { sortChoices } from '../../gameHiragana';

const Choices = ({ hiraganaState, onChoiceClick }) => {
  const [currentChoices, setCurrentChoices] = useState(sortChoices(hiraganaState));
  const currentKey = Object.keys(hiraganaState).find(k => hiraganaState[k].selected);


  useEffect(() => {
    setCurrentChoices(sortChoices(hiraganaState));
  }, [hiraganaState]);

  return (
    <div className="container-fluid d-flex flex-column align-items-center justify-content-center text-center z-1">
      <div className="row w-100 justify-content-center g-4">
        {currentChoices.map((c, index) => (
          <Choice key={`${currentKey}-${index}-${c}`} text={c} onClick={onChoiceClick} />
        ))}
      </div>
    </div>
  );
};

export default Choices;
