import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount((count) => count + 1);
  };

  const decrement = () => {
    setCount((count) => Math.max(0, count - 1));
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <>
      <div>
        <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Counter Trainer</h1>
      <div className="card">
        <button onClick={increment}>
          Увеличить
        </button>
        <button onClick={decrement} disabled={count === 0}>
          Уменьшить
        </button>
        <button onClick={reset}>
          Сброс
        </button>
        <TextStatus count={count} />
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

function TextStatus({count})
{
  if (count === 0) {
    return <p>Старт</p>;
  } else if (count >= 1 && count < 5) {
    return <p>Набираем темп</p>;
  } else if (count >= 5) {
    return <p>Отлично</p>;
  }
}

export default App
