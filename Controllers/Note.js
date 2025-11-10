import Note from '../models/Note.js'

export const getNote=async(req,res,next)=>{
  try{
      const notes=await Note.find({userId:req.userId})
    return res.status(200).json({success:true,notes})

  }catch(err){
       return res.status(500).json({success:false,message:"can't retrieve data"})
  }
}
export const addNote=async(req,res,next)=>{
    try{
        const{title,content,tag}=req.body;
       if(!title)
        return res.status(400).json({success:false,message:"title is required"})
       if(!content)
        return res.status(400).json({success:false,message:"content is required"})
       if(!tag || tag.length===0){
        return res.status(400).json({success:false,message:"tag is required"})
       }
         const newNote=new Note({
          title,content,tags:tag,userId:req.userId
         })
         await newNote.save();
         return res.status(200).json({success:true,message:'note is added'})
    }catch(err){
        return res.status(500).json({message:'error in adding note'})
    }
}
export const deleteNote=async(req,res,next)=>{
  try{
    const {id}=req.params
   const deleteNote= await Note.findByIdAndDelete(id)
    return res.status(200).json({success:true,deleteNote})

  }catch(err){
   return res.status(500).json({success:false,message:"cant delete data"})
  }
}
export const editNote=async(req,res,next)=>{
   try{
    const {id}=req.params
   const updateNote= await Note.findByIdAndUpdate(id,req.body)
    return res.status(200).json({success:true,updateNote})

  }catch(err){
   return res.status(500).json({success:false,message:"cant update data"})
  }
}