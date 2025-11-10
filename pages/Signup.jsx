import React, { useEffect } from 'react'
import Navbar from '../Components/Navbar'
import { Link } from 'react-router-dom'
import FormFiled from '../Components/FormFiled'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {useForm} from 'react-hook-form'
import axios from 'axios'


const Signup = () => {
 
  const[error,setError]=useState('')
  const navigate=useNavigate()


  
  const {register,formState:{errors},handleSubmit}=useForm({
    mode:'onBlur',
  });
  const formHandler=async(data)=>{
  
    try{
    const response=await axios.post('http://localhost:5000/api/register',
      data
    ) 

    console.log(response.data.error)
    if(response.data.success){
      navigate('/login')
    }
    
  }catch(err){
    if(err.response){
      setError(err.response.data.message)
    }

      
    console.log('error in api reaching',err)
  }
  }
  return (
    <div>
      <Navbar/>
      <div className='flex justify-center items-center'>
    <div className='w-96 mt-28 py-10 px-7 border border-gray-400 flex flex-col'>
    <form onSubmit={handleSubmit(formHandler)} noValidate> 
  <h3 className='text-center font-bold text-3xl py-5'>SignUp</h3>
  {error&&
  <p className='font-light text-red-500 p-3'>{error}</p>
  }
  <input className='input-box' type="text" placeholder='Username' 
  {
    ...register('name',{
      required:'username is required',
      minLength:{value:3,message:'at least 3 characters'}
    })
  }/>
  {errors.name&& <p className='text-red-500 mb-2'>{errors.name.message}</p>}
  <FormFiled  register={register} errors={errors}/>
 
  <button type='submit' className=' w-full bg-blue-600 focus:bg-blue-800 text-white px-10 py-2 rounded'>Create an Account</button>
  <p className='font-medium p-3'>Already have an account?<Link className='ms-3 text-blue-400 underline' to="/login">Login</Link></p>
 
  
  
</form> 
</div>
</div>
    </div>
  )
}

export default Signup
