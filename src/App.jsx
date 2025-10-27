import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./components/home/Home"
import LogIn from "./components/LogIn"
import Registration from "./components/Registration"

function App() {

  return (
   <>
  <BrowserRouter>
  <Routes>
  <Route  index element={<Home/>}/>
  <Route  path="/registration" element={<Registration/>}/>
  <Route  path="/login" element={<LogIn/>}/>
  
  </Routes>
  </BrowserRouter>
   </>
  )
}

export default App
