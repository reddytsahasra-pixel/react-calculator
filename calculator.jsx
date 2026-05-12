import React, { useState } from "react";
import "./calculator.css";

function Calculator() {

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(0);

  function addNumbers() {
    setResult(Number(num1) + Number(num2));
  }

  function subNumbers() {
    setResult(Number(num1) - Number(num2));
  }

  function mulNumbers() {
    setResult(Number(num1) * Number(num2));
  }

  function divNumbers() {
    setResult(Number(num1) / Number(num2));
  }

  function modNumbers() {
    setResult(Number(num1) % Number(num2));
  }

  function resetData() {
    setNum1("");
    setNum2("");
    setResult(0);
  }

  return (
    <div className="calculator">

      <h1>Simple Calculator</h1>

      <label>First Number</label>

      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <label>Second Number</label>

      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <div className="buttons">

        <button onClick={addNumbers}>+</button>

        <button onClick={subNumbers}>-</button>

        <button onClick={mulNumbers}>*</button>

        <button onClick={divNumbers}>/</button>

        <button onClick={modNumbers}>%</button>

        <button onClick={resetData}>Reset</button>

      </div>

      <h2>Result : {result}</h2>

    </div>
  );
}

export default Calculator;