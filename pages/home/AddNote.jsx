import React, { useEffect } from 'react'
import { IoMdClose } from 'react-icons/io'
import { RiAddLargeFill } from 'react-icons/ri'
import { useState } from 'react'
const AddNote = ({onClose,addNote,error,editNote,isEditing,edit}) => {
  const[title,setTitle]=useState('')
    const[content,setContent]=useState("")
    const[Inptag,setInptag]=useState("")
    const[tag,setTag]=useState([])
    useEffect(()=>{
       if(edit){
        setContent(edit.content)
        setTitle(edit.title)
        setTag(edit.tags)
       }
    },[edit])
    const handlerTag=()=>{
      console.log('call is getted')
      if(Inptag.trim()!==""){
        setTag([...tag,Inptag.trim()])
        setInptag("")
      }
     
      
    }
    const handleKeyDown=(e)=>{
      if(e.key==="Enter")
        handlerTag();
    }
    const handleTagcls=(tagRemove)=>{
    setTag(tag.filter((tag)=>tag!==tagRemove))

    }
    const noteHandler=async()=>{
      if(isEditing){
        console.log(edit._id)
        editNote(edit._id,title,content,tag);
      }else{
        addNote({title,content,tag});
      }

    }
    
  return (
   <div className='relative'> 
     <button className='w-10 h-10 rounded-full flex items-center justify-center absolute -top-3 -right-3 hover:bg-slate-50' onClick={onClose}>
      <IoMdClose className='text-xl text-slate-400'/></button>
    <div className='flex flex-col gap-2'>
      {error&&<p className='text-red-600 p-2'>{error}</p>}
      <label  className='input-label'>TITLE</label>
      
      <input className='w-full outline-none text-2xl mb-3 text-slate-950' type='text'name='title' id='title' placeholder='Go TO GYM AT 5' value={title} onChange={(e)=>setTitle(e.target.value)}/>
      </div>
      <div className='flex flex-col gap-2 mt-4'>
      <label className='input-label'>CONTENT</label>
      <textarea className='w-full max-h-3/4 text-sm text-slate-950 outline-none bg-slate-50 p-2 rounded' rows={10} type='text' name='content' id='content' placeholder='Content' value={content} onChange={(e)=>setContent(e.target.value)} />
    </div> 
    <div className='mt-3'>

<label className='input-label'>Tags</label>
    {/* tag part */}
  <div>
     
        
          <div className='flex items-center  gap-2 flex-wrap mt-2'>
     {tag&&
        tag.map((tag,index)=>(
              <span className='flex items-center gap-2 text-sm text-slate-900 bg-slate-100 px-3 py-1 rounded'key={index} >
          #{tag}
          <button>
            <IoMdClose onClick={()=>handleTagcls(tag)}/>
          </button>
           </span>
        ))
      
     }
       
         
      </div>
     
      <div className='flex items-center gap-4 mt-3'>
       <input className='outline-none text-sm background-transparent p-3 border border-slate-300 rounded-md' type='text' id='addtag'name='addtag'  placeholder='Add tags'value={Inptag} onChange={(e)=>setInptag(e.target.value)} onKeyDown={handleKeyDown} />
       <button className='rounded-md border border-blue-700 hover:bg-blue-700 p-2' onClick={handlerTag}  >
        <RiAddLargeFill size={20} className='text-2sl text-blue-700 hover:text-white'/>
       </button>
      </div>
    </div>

 <button type='submit' className='font-medium p-3 mt-5 bg-blue-600 hover:bg-blue-700' onClick={noteHandler}>{isEditing?"Update" :"Add"}</button>
    </div>
    
      
  </div>
  )
}

export default AddNote
