import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Login from './components/Login'
import Signup from './components/Signup'
import Home from './components/Home'
import './App.css'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken(null)
  }

  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <h1>Social App</h1>
          {token && <button onClick={handleLogout}>Logout</button>}
        </nav>
        <Routes>
          <Route path="/login" element={token ? <Navigate to="/feed" /> : <Login setToken={setToken} />} />
          <Route path="/signup" element={token ? <Navigate to="/feed" /> : <Signup setToken={setToken} />} />
          <Route path="/feed" element={token ? <Home /> : <Navigate to="/login" />} />
          <Route path="/" element={<Navigate to="/feed" />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
