import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Nav from './components/Nav'
import Background from './components/Background'
import Event from './components/Event'
import Making from './components/Making'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Nav />
     <Background />
      <Making />
    </>
  )
}

export default App
