import React from "react";
import { useDispatch, useSelector } from "react-redux";
import "./App.css";

const App = () => {
  const state = useSelector((state) => state);
  const dispatch = useDispatch();

  const getCount = () => {
    for (let item of state) {
      if (typeof item === "number") return item;
      if (item?.count !== undefined) return item.count;
    }
    return "N/A";
  };

  const getCount2 = () => {
    for (let item of state) {
      if (item?.count2 !== undefined) return item.count2;
    }
    return "N/A";
  };

  // ✅ FIX: define variables before JSX
  const count = getCount();
  const count2 = getCount2();

  return (
    <div className="app">
      <h2>Redux Counter Task</h2>

      <p className="value">Count: {count}</p>
      <p className="value">Count2: {count2}</p>

      <div className="buttons">
        <button onClick={() => dispatch({ type: "INCREMENT_COUNT" })}>
          + Count
        </button>
        <button onClick={() => dispatch({ type: "DECREMENT_COUNT" })}>
          - Count
        </button>
      </div>

      <div className="buttons">
        <button onClick={() => dispatch({ type: "INCREMENT_COUNT2" })}>
          + Count2
        </button>
        <button onClick={() => dispatch({ type: "DECREMENT_COUNT2" })}>
          - Count2
        </button>
      </div>

      <button className="reset" onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>
    </div>
  );
};

export default App;
