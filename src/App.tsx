import React, {
  useState,
  useRef,
} from 'react';
import "./App.css";

function App() {
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLParagraphElement>(null);
  const [result, setResult] = useState(0);

  function plus(e: React.MouseEvent<HTMLButtonElement>): void {
    e.preventDefault();
    if (inputRef.current) {
      const value = Number(inputRef.current.value);
      setResult((result) => result + value);
    }
  }

  function minus(e: React.MouseEvent<HTMLButtonElement>): void {
    e.preventDefault();
    if (inputRef.current) {
      const value = Number(inputRef.current.value);
      setResult((result) => result - value);
    }
  }

  function times(e: React.MouseEvent<HTMLButtonElement>): void {
    e.preventDefault();
    if (inputRef.current) {
      const value = Number(inputRef.current.value);
      setResult((result) => result * value);
    }
  }

  function divide(e: React.MouseEvent<HTMLButtonElement>): void {
    e.preventDefault();
    if (inputRef.current) {
      const value = Number(inputRef.current.value);
      setResult((result) => (value !== 0 ? result / value : result));
    }
  }

  function resetInput(e: React.MouseEvent<HTMLButtonElement>): void {
    e.preventDefault();
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  function resetResult(e: React.MouseEvent<HTMLButtonElement>): void {
    e.preventDefault();
    setResult(0);
  }

  return (
    <div className="App">
      <div>
        <h1>Simplest Working Calculator</h1>
      </div>
      <form>
        <p ref={resultRef}>
          {result}
        </p>
        <input
          pattern="[0-9]"
          ref={inputRef}
          type="number"
          placeholder="Type a number"
        />
        <button type="button" onClick={plus}>add</button>
        <button type="button" onClick={minus}>subtract</button>
        <button type="button" onClick={times}>multiply</button>
        <button type="button" onClick={divide}>divide</button>
        <button type="button" onClick={resetInput}>reset input</button>
        <button type="button" onClick={resetResult}>reset result</button>
      </form>
    </div>
  );
}

export default App;