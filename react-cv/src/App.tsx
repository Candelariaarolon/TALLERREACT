import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Curriculum from './components/curriculum/curriculum'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1 style={{ color: 'white' }}>Bienvenido al CV</h1>} />
        <Route path="/curriculum" element={<Curriculum />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
