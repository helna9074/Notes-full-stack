import mongoose from "mongoose";
const Schema=mongoose.Schema
const noteSchema=new Schema({
    title:{type:String,required:true},
     content:{type:String,required:true},
      tags:{type:[String],required:true},
      userId:{type:mongoose.Schema.Types.ObjectId,ref:'User'}

},{timestamps:true})
export default mongoose.model('Note',noteSchema)