import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Registration from './component/Registration'
import LogIn from './component/LogIn'
import Home from './component/home/Home'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route index element={<Registration/>}/>
      <Route path='/login' element={<LogIn/>}/>
      <Route path='/home' element={<Home/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App