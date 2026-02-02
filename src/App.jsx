import React from 'react'
import Home from '../Pages/Home'
import Appointment from '../Pages/Appointment'
import Services from '../Pages/Services'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import ScrollToTop from '../Component/ScrollToTop'


const App = () => {
  return (<>
    <BrowserRouter>
    <ScrollToTop/>
    <Routes>
             <Route path='/' element={<Home/>} />
             <Route path='/services' element={<Services/>} />
            <Route path='/appointment' element={<Appointment/>}/>
    </Routes>
    </BrowserRouter>
  </>
  )
}

export default App