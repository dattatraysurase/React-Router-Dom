
import React from 'react'
import Home from './Views/Home'
import Login from './Views/Login'
import Signup from './Views/Signup'
import { BrowserRouter, Routes, Route } from "react-router-dom";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App
