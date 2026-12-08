import { Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home.jsx'
import { Auth } from './pages/Auth.jsx'
import { Checkout } from './pages/Checkout.jsx'
import './App.css'

function App() {

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="*" element={<h1>404 - Not Found</h1>} />

      </Routes>
    </div>
  )
}

export default App
