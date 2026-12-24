import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'
import ListEmployeeComponent from './component/ListEmployeeComponent'
import HeaderComponent from './component/HeaderComponent'
import FooterComponent from './component/FooterComponent'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <HeaderComponent/>
    <ListEmployeeComponent/>
    <FooterComponent/>
    </>
  )
}

export default App
