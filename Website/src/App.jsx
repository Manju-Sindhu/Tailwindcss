import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './Component/Navbar'
import Footer from './Component/Footer'
import { Outlet } from 'react-router'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar/>
     <Outlet/>
     <Footer/>
    </>
  )
}

export default App
