import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Header'
import Hero from './Hero'
import About from './About'
import Projects from './Projects'
import Services from './Services'
import Skills from './Skills'
import Footer from './footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <About></About>
      <Projects></Projects>
      <Services></Services>
      <Skills></Skills>
      <Footer></Footer>

    </>
  )
}

export default App
