import React, { useState } from 'react'
import { IoMdEye } from 'react-icons/io'
import { IoMdEyeOff } from 'react-icons/io'

const FormFiled = ({register,errors}) => {
  const[state,setState]=useState(false)
  return (
    <div>
       <input className='input-box'  type="email" placeholder='Email'
       {
        ...register('email',{
          required:'Email is required',
          pattern:{
            value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message:'Invalid email'
          }
        })
       } />
       {errors.email&&<p className='text-red-500 font-light mb-2'>{errors.email.message}</p>}

   <div className='flex items-center bg-transparent border-[1.5px] px-5 rounded mb-3'>
      <input className='w-full text-sm bg-transparent py-3 mr-3 rounded outline-none' placeholder='password' type={state? 'text':'password'}{
        ...register('password',{
          required:'password is required',
          minLength:{value:5,message:'At least 6 characters'}
        })
      } />
      
     {state?
         <IoMdEye size={22} 
       className='cursor-pointer text-blue-600' onClick={()=>setState(!state)}/>:
       <IoMdEyeOff size={22} 
       className='cursor-pointer text-blue-600'  onClick={()=>setState(!state)}/>
     }
     <p>
      

     </p>

         
        
      
       
    </div>
    {errors.password&&<p className='text-red-500 mb-2'>{errors.password.message}</p>}  
    </div>
  )
}

export default FormFiled
