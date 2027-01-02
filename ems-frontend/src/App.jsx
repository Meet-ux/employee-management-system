import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'
import ListEmployeeComponent from './component/ListEmployeeComponent'
import HeaderComponent from './component/HeaderComponent'
import FooterComponent from './component/FooterComponent'
import { BrowserRouter, Routes , Route } from 'react-router-dom'
import EmployeeComponent from './component/EmployeeComponent'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
        <HeaderComponent/>
        <Routes>
            {/* http://localhost:3000/employees */}
            
            <Route path='/employees' element = {<ListEmployeeComponent/>} ></Route>
            {/* http://localhost:3000/add-employee */}
            <Route path='/add-employee' element={<EmployeeComponent/>}></Route>
        </Routes>
        <FooterComponent/>
    </BrowserRouter>
    </>
  )
}

export default App
