import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';

/** Making cards like in Lucid 1.2: write the term, turn the card over, write the definition, add the next one. */
export function FlashCard() {
  const [back, setBack] = useState(false);
  const [term, setTerm] = useState('');
  const [definition, setDefinition] = useState('');
  const [made, setMade] = useState(0);
  const termField = useRef<HTMLTextAreaElement>(null);
  const definitionField = useRef<HTMLTextAreaElement>(null);
  const ready = term.trim() !== '' && definition.trim() !== '';

  const turn = (toBack: boolean) => {
    setBack(toBack);
    (toBack ? definitionField : termField).current?.focus({ preventScroll: true });
  };
  const add = () => {
    // The next card has to exist before it can take focus, and phones only open the keyboard inside the tap.
    flushSync(() => {
      setMade(made + 1);
      setTerm('');
      setDefinition('');
      setBack(false);
    });
    termField.current?.focus({ preventScroll: true });
  };

  return (
    <div className="flash">
      <div className="flash-row" key={made} data-first={made === 0}>
        <div className="flash-card" data-back={back}>
          <textarea ref={termField} value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Enter a term" aria-label="Term" maxLength={70} tabIndex={back ? -1 : 0} aria-hidden={back} />
          <textarea ref={definitionField} value={definition} onChange={(e) => setDefinition(e.target.value)} placeholder="Enter a definition" aria-label="Definition" maxLength={110} tabIndex={back ? 0 : -1} aria-hidden={!back} />
        </div>
        <span className="flash-next" data-ready={definition.trim() !== ''} aria-hidden="true">+</span>
      </div>
      <div className="flash-dock">
        <button type="button" aria-pressed={!back} onClick={() => turn(false)}>Term</button>
        <button type="button" aria-pressed={back} data-hint={!back && term.trim() !== '' && definition.trim() === ''} onClick={() => turn(true)}>Definition</button>
        <button type="button" className="flash-add" disabled={!ready} onClick={add}>Add card</button>
      </div>
      <p className="flash-count" aria-live="polite">{made > 0 && `${made} ${made === 1 ? 'card' : 'cards'} made`}</p>
    </div>
  );
}
