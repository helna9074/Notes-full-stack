import React from 'react'
import Navbar from '../Components/Navbar'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { IoMdEye } from 'react-icons/io'
import { IoMdEyeOff } from 'react-icons/io'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/ContextProvider'
const Login = () => {
  const[email,setEmail]=useState('')
  const[password,setPassword]=useState('')
  const[state,setState]=useState(false)
  const[error,setError]=useState('')
  const{login}=useAuth()
  const navigate=useNavigate()


  const formHandler=async(e)=>{
    e.preventDefault()
        setError('') 
    try{
         const response=await axios.post('http://localhost:5000/api/login',{
        email,password
       })
       console.log(response.data)
       if(response.data.success){
           toast.success("Login successfull")
           localStorage.setItem('token',response.data.token)
           console.log(response.data.user)
           login(response.data.user)
            navigate('/')
       }
    }catch(error){
      console.log('error in reaching api',error)
      if(error.response.data){
        setError(error.response.data.message)
        toast.error('Login failed')
       
      }
      
    }
  
      
  }
  return (
    <div>
      <Navbar/>
      <div className='flex justify-center items-center'>
    <div className='w-96 mt-28 py-10 px-7 border border-gray-400 flex flex-col'>
      
    <form onSubmit={formHandler} noValidate>
          <h3 className='text-center font-bold text-3xl py-5'>Login</h3>
             {error&&<p className='text-red-500 p-3'>{error}</p>}
          <div>
                <input className='input-box'  type="email" placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)} />
    
         
            <div className='flex items-center bg-transparent border-[1.5px] px-5 rounded mb-3'>
               <input className='w-full text-sm bg-transparent py-3 mr-3 rounded outline-none' placeholder='password' type={state? 'text':'password'} value={password} onChange={(e)=>setPassword(e.target.value)} />
               
              {state?
                  <IoMdEye size={22} 
                className='cursor-pointer text-blue-600' onClick={()=>setState(!state)}/>:
                <IoMdEyeOff size={22} 
                className='cursor-pointer text-blue-600'  onClick={()=>setState(!state)}/>
              }
         
        
                
             </div>
           
             </div>
  <button type='submit' className=' w-full bg-blue-600 focus:bg-blue-800 text-white px-10 py-2 rounded'>Login</button>
  <p className='font-medium p-3'>Not registered yet?<Link className='ms-3 text-blue-400 underline' to="/signup">Login</Link></p>
        </form> 
        </div>
        </div>
 
    </div>
  )
}

export default Login
