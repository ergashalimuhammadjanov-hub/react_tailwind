import React from 'react'
import Home from './home/Home'
import About from './about/About'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  return (

    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/about' element={<About />}/>
        </Routes>
      
      </BrowserRouter>
    </>
  )
}

export default App