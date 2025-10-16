import React from 'react'
import Home from './assets/Home'
import Nopage from './assets/Nopage'
import { BrowserRouter, Routes, Route} from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Nopage />} />
       
      </Routes>
    </BrowserRouter>
  )
}

export default App