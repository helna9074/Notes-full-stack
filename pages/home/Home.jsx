import React, { useEffect,useState } from 'react'
import {Modal} from 'react-responsive-modal'
import AddNote from './AddNote'
import Note from '../../Components/Note'
import Navbar from '../../Components/Navbar'
import 'react-responsive-modal/styles.css'
import { RiAddLargeFill } from "react-icons/ri";
import axios from 'axios'
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom'
const Home = () => {
  const [error,setError]=useState('')
  const[open,setOpen]=useState(false)
 const[notes,setNotes]=useState([])
 const[edit,setEdit]=useState(null)
 const[isEditing,setIsEditing]=useState(false)
 const navigate=useNavigate();

 
 useEffect(()=>{
         fetchNote();
   
    }
  
    ,[])
 
  const fetchNote=async()=>{
    try{
      
         const {data}=await axios.get('http://localhost:5000/api/note',{
         headers:{
                   Authorization:`Bearer ${localStorage.getItem('token')}`
         }
    })
    if(data.success){
       const notes=data.notes
       setNotes(notes)
      
    }
   
   
  }catch(err){
      console.log(err)
    }
  }
  const onClose=()=>{
    setOpen(false)
  }
  const addNote=async({title,content,tag})=>{
    try{
        
        const res=await axios.post('http://localhost:5000/api/add-note',{
        title,content,tag
      },{
        headers:{
          Authorization:`Bearer ${localStorage.getItem('token')}`
        }
      })
     if(res.data.success){
      fetchNote()
      onClose();
       Swal.fire({
  title: "Note is Added Successfully",
  icon: "success",
  draggable: true
});
     }
     
    }catch(err){
       setError(err.response.data.message)
      
    }
  }
  const deleteNote=async(Id)=>{
    try{
         const res= await axios.delete(`http://localhost:5000/api/delete-note/${Id}`,{
        headers:{
          Authorization:`Bearer ${localStorage.getItem('token')}`
        }
        })
        console.log(res)
         if(res.data.success){
          fetchNote();
         }
         
        
    }catch(err){
         console.log('error in reaching ',err)
    }

  }
 const editNote=async(Id,title,content,tag)=>{
    try{
         const res= await axios.put(`http://localhost:5000/api/edit-note/${Id}`,{title,content,tags:tag},{
        headers:{
          Authorization:`Bearer ${localStorage.getItem('token')}`
        }
        })
        console.log(res)
         if(res.data.success){
          fetchNote();
           editOff();
         }
         
        
    }catch(err){
         console.log('error in reaching ',err)
    }

  }
  const editHandler=(note)=>{
    setOpen(true)
    setEdit(note)
    setIsEditing(true)

  }
  const editOff=()=>{
    setOpen(false)
    setIsEditing(false)
    setEdit(null)
  }


  return (
    <>
       <Navbar/>
    
    <button className={`bg-blue-500 rounded-2xl absolute bottom-4 right-6 transition ${
    open ? "opacity-50 pointer-events-none" : "opacity-100"}`} onClick={()=>setOpen(true)} disabled={open}>
       <RiAddLargeFill size={60} className='p-5 text-white'/>
      </button>
      <div className='container  mx-auto lg:p-5'>
      <div className='grid lg:grid-cols-3 md:grid-cols-2 gap-4 mt-8'>
      {notes.map((note,index)=>(
        <Note key={index} note={note} deleteNote={deleteNote}  editHandler={editHandler}/>
      ))}
     </div>
     </div>
      <Modal 
      open={open}
      onClose={onClose}
      showCloseIcon={false}
       styles={{overlay:{
        backgroundColor:'rgba(0,0,0,0.2)',
      },
       modal:{
        marginTop:'100px',
       }
        
      
      }} 
      classNames={{
        modal:"lg:w-[40%] w-[50%] max-h-[75%] bg-white mx-auto rounded-md  p-5 overflow-scroll ${open ? 'pointer-events-none opacity"

      }}
      contentLable=""
     >
      {/* {error&&<p>{error}</p>} */}
     <AddNote onClose={onClose} addNote={addNote}  error={error} isEditing={isEditing} editNote={editNote} edit={edit}/>
     </Modal>
    </>
  )
}

export default Home
