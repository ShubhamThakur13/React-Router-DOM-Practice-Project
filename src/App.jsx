import React from 'react'
import Navbar from './component/Navbar'
import { Routes, Route } from 'react-router-dom'
import Mission from './pages/Mission'
import Home from './pages/Home'
import Pricing from './pages/Pricing'
import HowitWorks from './pages/HowitWorks'
import Error from './pages/Error'
import Demo from './pages/Demo'
import Contact from './pages/Contact'

const App = () => {
  return (
    <div className='main text-black'>
      <Navbar />
      
      <Routes>
        <Route path='/' element = {<Home/> }/>
        <Route path='/Mission' element = {<Mission />}/>
        <Route path='/HowitWorks' element={<HowitWorks/>}/>
        <Route path='/pricing' element = {<Pricing />}/>


        {/* For Error Management */}
        <Route path='*' element = {<Error/>}/>

        <Route path='/Demo' element = {<Demo/>}/>


        {/* Dynamic Route  */}
        <Route path='/Demo/:id' element = {<Contact />}/>
      </Routes>
    </div>
  )
}

export default App
