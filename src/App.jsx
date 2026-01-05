import { useState } from 'react'
import React from 'react'
import './App.css'

import Hero from './components/HeroSection'
import OurWork from './components/OurWork'
import Skills from './components/Skills'
import Navbar from './components/navBar/NavBar'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar/>
      <Hero/>
      <OurWork/>
      <Skills/>
      <Footer/>
    </>
  )
}

export default App
