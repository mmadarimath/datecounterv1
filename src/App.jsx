import { useState } from "react";
import "./App.css";

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const date = new Date();
  date.setDate(date.getDate() + count);

  return (
    <>
      <div
        className="steps"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <button onClick={() => setStep((step) => step - 1)}>Back</button>
        <p>Step: {step}</p>
        <button onClick={() => setStep((step) => step + 1)}>Next</button>
      </div>

      <div
        className="counter"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <button onClick={() => setCount((c) => c - step)}>Back</button>
        <p>Count: {count}</p>
        <button onClick={() => setCount((c) => c + step)}>Next</button>
      </div>

      <p>
        <span>
          {count === 0
            ? "Today is"
            : count > 0
            ? `${count} days from today is`
            : `${Math.abs(count)} days ago was`}
        </span>
        <span> {date.toDateString()}</span>
      </p>
    </>
  );
}

function App() {
  return (
    <>
      <Counter />
    </>
  );
}

export default App;
