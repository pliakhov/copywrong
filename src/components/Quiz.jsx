import React, { useState } from "react";
import { quiz } from "../data.js";
export default function Quiz() {
  const [qi, setQi] = useState(0),
    [answers, setAnswers] = useState([]);
  const q = quiz[qi],
    answer = answers[qi],
    done = qi === quiz.length;
  const score = answers.filter((a, i) => a === quiz[i].a).length;
  return (
    <section id="quiz" className="module">
      <h2 className="bar">Copyright Quiz</h2>
      <div className="module-inner">
        <div id="quiz-content">
          {done ? (
            <>
              <h2>
                Creator score: {score}/{quiz.length}
              </h2>
              <p>
                Keep creating, and keep checking your rights. Revisit the
                lessons or try again.
              </p>
            </>
          ) : (
            <>
              <small>
                Question {qi + 1} of {quiz.length}
              </small>
              <h3>{q.q}</h3>
              <div id="options">
                {q.o.map((o, i) => (
                  <button
                    key={i}
                    className={
                      "quiz-option" +
                      (answer === undefined
                        ? ""
                        : i === q.a
                          ? " correct"
                          : i === answer
                            ? " wrong"
                            : "")
                    }
                    disabled={answer !== undefined}
                    onClick={() => setAnswers((old) => [...old, i])}
                  >
                    {o}
                  </button>
                ))}
              </div>
              <div
                id="feedback"
                className="feedback"
                role="status"
                hidden={answer === undefined}
              >
                {answer === q.a ? "Correct! " : "Not quite. "}
                {q.e}
              </div>
            </>
          )}
        </div>
        <div className="quiz-controls">
          <button
            id="quiz-next"
            disabled={done || answer === undefined}
            onClick={() => setQi((i) => i + 1)}
          >
            {qi === quiz.length - 1 ? "See score »" : "Next question »"}
          </button>
          <button
            id="quiz-reset"
            onClick={() => {
              setQi(0);
              setAnswers([]);
            }}
          >
            Start over
          </button>
        </div>
      </div>
    </section>
  );
}
