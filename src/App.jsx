import { useState } from 'react'
import './App.css'

function AddTwoNumbers() {
  const [firstValue, setFirstValue] = useState('')
  const [secondValue, setSecondValue] = useState('')
  const firstNumber = Number(firstValue) || 0
  const secondNumber = Number(secondValue) || 0
  const sum = firstNumber + secondNumber

  return (
    <div className="card">
      <h1>Add Two Numbers</h1>
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <input
          type="number"
          value={firstValue}
          onChange={(e) => setFirstValue(e.target.value)}
          placeholder="First number"
        />
        <span>+</span>
        <input
          type="number"
          value={secondValue}
          onChange={(e) => setSecondValue(e.target.value)}
          placeholder="Second number"
        />
        <span>=</span>
        <output aria-live="polite" style={{ minWidth: 60, display: 'inline-block', textAlign: 'center' }}>
          {sum}
        </output>
      </div>
    </div>
  )
}

function App() {
  return (
    <>
      <AddTwoNumbers />
    </>
  )
}

export default App
