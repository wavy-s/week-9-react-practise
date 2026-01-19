import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  function increaseCount()
{
    setCount(count + 1)
}

  function decreaseCount()
{
    setCount(count - 1)
}

  function resetCount()
{
    setCount(0)
}


  return (
    <>
      <div>
        <h1>Count: {count}</h1>
        <button onClick={increaseCount}>Increase</button>
        <button onClick={decreaseCount}>Decrease</button>
        <button onClick={resetCount}>Reset</button>
      </div>
    </>
  )
}

export default App
