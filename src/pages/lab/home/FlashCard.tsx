import { useRef, useState } from 'react';

/** Lucid's empty card. You type on it, turn it over, and type on the back, like in the app. */
export function FlashCard() {
  const [back, setBack] = useState(false);
  const term = useRef<HTMLTextAreaElement>(null);
  const definition = useRef<HTMLTextAreaElement>(null);
  const flip = () => {
    setBack(!back);
    (back ? term : definition).current?.focus({ preventScroll: true });
  };
  return (
    <div className="flash">
      <button type="button" onClick={flip}>
        Flip
      </button>
      <div className="flash-card" data-back={back}>
        <textarea ref={term} placeholder="Enter a term" aria-label="Term" maxLength={70} tabIndex={back ? -1 : 0} aria-hidden={back} />
        <textarea ref={definition} placeholder="Enter a definition" aria-label="Definition" maxLength={110} tabIndex={back ? 0 : -1} aria-hidden={!back} />
      </div>
    </div>
  );
}
