import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import spacify from '/spacify.png'
import Navbar from './components/Navbar'
import { Routes,Route } from 'react-router-dom'
import { Mars } from './components/Mars'
import { Planet } from './components/Planet'
import { Loader } from './components/Loader'
import { APOD } from './components/Apod.jsx'
import { Home } from './Home.jsx'


function App() {

  return (
    <>
    <div>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/mars' element={<Mars />} />
        <Route path='/apod' element={<APOD />} />
        <Route path='/planet' element={<Planet />} />
        
      </Routes>
  
    </div>
     
    </>
  )
}

export default App
