import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Nav from './components/Nav'
import Background from './components/Background'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Nav/>
     <Background/>
    </>
  )
}

export default App
