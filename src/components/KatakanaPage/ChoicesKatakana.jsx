import { useState, useEffect } from 'react';
import Choice from './ChoiceKatakana';
import { sortChoices } from '@/gameKatakana.js';

const Choices = ({ katakanaState, onChoiceClick }) => {
  const [currentChoices, setCurrentChoices] = useState(sortChoices(katakanaState));
  const currentKey = Object.keys(katakanaState).find(k => katakanaState[k].selected);


  useEffect(() => {
    setCurrentChoices(sortChoices(katakanaState));
  }, [katakanaState]);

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
