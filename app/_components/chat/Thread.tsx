import React, { useEffect, useRef} from 'react'

export type Turn = {
    id: string;
    question: string;
    answer: string;
};

type ThreadProps = {
    turns: Turn[];
    pending: boolean;
}

export const Thread = ({ turns, pending }: ThreadProps) => {
  const tail = useRef<HTMLDivElement>(null);
  const lastAnswerLength = turns.at(-1)?.answer.length;

  useEffect(() => {
    tail.current?.scrollIntoView({ block: "end" });
  }, [turns.length, lastAnswerLength, pending]);

  return (
    <div>
      {turns.map((turn) => (
        <div key={turn.id}>
          <p>{turn.question}</p>
          <p>{turn.answer}</p>
        </div>
      ))}
      {pending && <p>Бичиж байна...</p>}
      <div ref={tail} />
    </div>
  );
};
