import React, { useState } from 'react'
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import {BsPin} from 'react-icons/bs'
const Note = ({note,deleteNote,editHandler}) => {
  const[ispinned,setPinned]=useState(false)
  return (
    
   <div className='border border-slate-200 hover:shadow-xl transition-all ease-in-out px-5 py-2 text-sm rounded-xs '>
       
               <div className='flex'>
          <p className="font-semibold flex flex-col leading-5 mt-2">{note.title}<span className='font-extralight text-sm text-slate-500'></span></p>
          <button className={`p-2 rounded-full ms-auto transition-colors duration-200 
    ${ispinned ? 'bg-blue-100' : 'hover:bg-blue-50'}`}onClick={()=>setPinned(!ispinned)}>
            <BsPin size={18} className={`${ispinned ? 'fill-blue-500 text-blue-500' : ' text-blue-500'}`}/>
          </button>
          
        </div>
     
      <p className='font-extralight text-sm text-slate-500 leading-6'>
      {note.content}
      </p>
      <div className='flex justify-between'>
      <div className='flex gap-3'>
        {note.tags.map((tag,index)=>(
          <p key={index} className='font-extralight text-sm text-slate-500 leading-7 '>#{tag}</p>
        ))}
      </div>
      <div className='flex gap-2'>
        <MdEdit size={20} className='text-slate-300' onClick={()=>editHandler(note)} />
        <MdDelete size={20} className='text-slate-300 'onClick={()=>deleteNote(note._id)}/>
      </div>
      </div>
       </div>
        
       
  )
}

export default Note
