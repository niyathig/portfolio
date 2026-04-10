import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Experience from './pages/Experience.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/experience/:id" element={<Experience />} />
    </Routes>
  )
}
