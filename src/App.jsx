import { useState } from 'react'
import{BrowserRouter,Routes,Route} from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './App.css'
import Signup from '../pages/Signup'
import Login from '../pages/Login'
import Home from '../pages/home/Home'
import ProtectedRoute from '../Components/ProtectedRoute'

function App() {
  

  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path="/" element={
              <ProtectedRoute>
                 <Home/>
              </ProtectedRoute>
             
          }/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/login" element={<Login/>}/>
            
     </Routes>
     </BrowserRouter>
     <Toaster position="top-center" reverseOrder={false} />
    </>
  )
}

export default App
