import React, { useState, useEffect } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

function Counter() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)
  const [history, setHistory] = useState([])

  useEffect(() => {
    setHistory(prev => [...prev, count])
  }, [count])

  
  const increment = () => {
    setCount(count + Number(step))
  }

  const decrement = () => {
    setCount(count - step)
  }

  const clearHistory = () => {
    setHistory([])
  }

  const incrementAsync = async () => {
    setTimeout(() => {
      setCount(count + 1 )
    }, 1000)
  }

  const decrementAsync = async () => {
    setTimeout(() => {
      setCount(count - 1 )
    }, 1000)
  }

  return (
    <>
    <h2>Counter Component</h2>
      
    <div className="card" style={{
      backgroundColor: 'inherit',
      color: 'inherit',
      width: '100%',
      display: 'flex',
    }}>

      <div style={{ width: 'max-content' }}>
      
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontSize:'25px' }}>
          Step: 
          <input 
            type="number" 
            value={step} 
            min={1}
            onChange={(e) => setStep(e.target.value)}
            style={{ marginLeft: '10px', width: '60px', fontSize:'20px', backgroundColor:'inherit', color:'inherit' }}
            />
        </label>
      </div>

      <div style={{ fontSize: '2em', marginBottom: '20px' }}>
        Count: {count}
      </div>

      <div>
        <button className="button" onClick={increment}>
          + {step}
        </button>
        <button className="button" onClick={decrement}>
          - {step}
        </button>
        <button className="button" onClick={() => setCount(0)}>
          Reset
        </button>
        <button className="button" onClick={incrementAsync}>
          +1 (Async)
        </button>
        <button className="button" onClick={decrementAsync}>
          -1 (Async)
        </button>
      </div>

        
      </div>

      <div style={{ maxWidth:'20%', marginLeft:'auto' }}>
        <h3 style={{ marginTop:0 }}>History ({history.length} items)</h3>
        <button className="button" onClick={clearHistory}>
          Clear History
        </button>
        <div style={{ maxHeight: '100px', overflow: 'auto', border: '1px solid #ccc', padding: '10px'}}>
          {history.map((value, index) => (
            <div key={index}>{value}</div>
          ))}
        </div>
      </div>

    </div>
  </>
  )
}

export default Counter
