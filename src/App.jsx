import { useState } from 'react'
import Nav from './partials/nav' 
import Hero from './partials/hero'
import Services from './partials/services'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Nav />
    <Hero />
    <Services />

    </>
  )
}

export default App
