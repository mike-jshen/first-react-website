import { useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(1)
  const navigate = useNavigate()

  const handleIncrement = () => {
    setCount(count + 100)
  }

  const homeContent = (
    <>
      <div>test 2</div>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <div>
        <h2>Mike Shen Website</h2>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={handleIncrement}>
          count is {count}
        </button>

        <button onClick={() => navigate('/about')}>
          about page
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )

  return (
    <Routes>
      <Route path="/" element={homeContent} />
    </Routes>
  )
}

export default App
