import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)
  const reset = () => setCount(0)

  return (
    <div className="counter-card">
      <h2 >Count: {count}</h2>
      
      <div className="buttons">
        <button onClick={decrement} className="btn minus">- 1</button>
        <button onClick={reset} className="btn reset">Reset</button>
        <button onClick={increment} className="btn plus">+ 1</button>
      </div>
    </div>
  )
}

export default Counter