import { useState } from "react";

export function Counter() {
  const [counter, setCounter] = useState(0);

  function handleCounterIncrement() {
    setCounter(counter + 1);
  }

  return (
    <div>
      <h2>{counter}</h2>
      <button onClick={handleCounterIncrement}>Increment</button>
    </div>
  );

  //è meglio passare una funzione perchè il risultato del counter in questo caso, non viene aggiornato immediatamente e potrebbe creare dei problemi
}
const handleIncrement = () => {
  setCounter((prevCounter) => prevCounter + incrementAmount);
};

const handleDecrement = () => {
  setCounter((prevCounter) => prevCounter - incrementAmount);
};

const handleReset = () => {
  setCounter(initialValue);
};

return (
  <div>
    <CounterDisplay count={counter} />

    <button onClick={handleIncrement}>+{incrementAmount}</button>
    <button onClick={handleDecrement}>-{incrementAmount}</button>
    <button onClick={handleReset}>Reset</button>
  </div>
);

export default Counter;
