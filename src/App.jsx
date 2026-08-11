import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Route,Routes } from 'react-router-dom'
import Header from './assets/Components/Header'
import Footer from './assets/Components/Footer'
import Home from './assets/Components/Home'
import About from './assets/Components/About'
import Contact from './assets/Components/Contact'

function App() {
  
  return (
    <>
       <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>

    </>
  )
}

export default App
