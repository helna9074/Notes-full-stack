import React from 'react'
import { IoIosClose } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { Link } from 'react-router-dom';
import { getInitials } from '../utils/helper';
import { useAuth } from '../context/ContextProvider'
const Navbar = () => {
  const {user,handlerLogout}=useAuth();
  return (
       
        <div className='px-6 py-2 bg-white drop-shadow flex justify-between'>
      <h2 className="text-2xl font-semibold text-black py-2">Notes</h2>
        <div className='lg:w-80 bg-slate-100 px-4 flex items-center rounded-md ms-[150px]'>
      <input className=" w-full text-sm py-[11px] bg-transparent outline-none"type='text' placeholder='Search Notes' id='search'name='search' />
      <IoIosClose size={30} className=' hover:text-slate-950 text-slate-400'/>
   <CiSearch size={25} className=' hover:text-slate-950 text-slate-400'/>
    </div>
    <div className='flex px-10 justify-center items-center'>
      {user? <p className='py-3 px-4 me-5 rounded-full text-slate-950 bg-slate-100'>{getInitials(`${user? user:''}`)}</p>:<Link to="/login" className='py-3 px-4 me-5 rounded-full text-slate-950 bg-slate-100'>?</Link>}
     
      <div>
       {user? <button className='underline text-slate-900 text-sm' onClick={handlerLogout}>Logout</button>:
        <>
           <Link to="/login" className='underline text-slate-900 text-sm me-5'>Login</Link>
           <Link to="/" className='underline text-slate-900 text-sm'>Signup</Link>
           </>
       } 
           
      
        
      </div>
    </div>
      
         
    </div>

  )
}

export default Navbar
