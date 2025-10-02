import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem("count");
    return savedCount ? Number(savedCount) : 0;
  });

  const [step, setStep] = useState(() => {
    const savedStep = localStorage.getItem("step");
    return savedStep ? Number(savedStep) : 1;
  });

  const updateCount = (newCount: number) => {
    setCount(newCount);
    localStorage.setItem("count", String(newCount));
  };

  const updateStep = (newStep: number) => {
    setStep(newStep);
    localStorage.setItem("step", String(newStep));
  };

  const displayCount = () => {
    if (count > 0) {
      return <p className="text-success">{count}</p>;
    } else if (count < 0) {
      return (
        <>
          <div className="w-100 text-danger d-flex align-items-center justify-content-center position-relative">
            <i className="bi bi-exclamation-triangle position-absolute start-0 ms-3"></i>
            <p className="m-0">{count}</p>
          </div>
        </>
      );
    } else {
      return <p className="text-secondary">{count}</p>;
    }
  };

  return (
    <div
      id="app"
      className="border rounded w-50 d-flex flex-column align-items-center gap-3 p-2"
    >
      <p className="display-6">Counter App</p>

      <div
        id="counter-card"
        className="border rounded d-flex justify-content-center align-items-center w-100 display-1"
      >
        {displayCount()}
      </div>

      <div id="btns" className="d-flex align-items-center gap-2">
        <button
          className="btn btn-warning rounded-circle"
          onClick={() => updateCount(count - step)}
        >
          <i className="bi bi-dash"></i>
        </button>
        <button
          className="btn btn-secondary rounded-circle"
          onClick={() => {
            updateCount(0);
            updateStep(1);
          }}
        >
          <i className="bi bi-arrow-counterclockwise"></i>
        </button>
        <button
          className="btn btn-primary rounded-circle"
          onClick={() => updateCount(count + step)}
        >
          <i className="bi bi-plus"></i>
        </button>
      </div>

      <div className="w-100 d-flex flex-column gap-2">
        <div className="w-100 d-flex justify-content-center gap-2 align-items-center">
          <p>Increment / Decrement by: </p>
          <input
            type="number"
            className="form-control p-1"
            placeholder="e.g. 5"
            value={step}
            onChange={(e) => updateStep(Number(e.target.value))}
          />
        </div>

        <button
          className="btn btn-outline-success p-1 w-50 align-self-center"
          onClick={() => updateCount(count * 2)}
        >
          Double the Count
        </button>
      </div>
    </div>
  );
};

export default App;
