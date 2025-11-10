import mongoose from "mongoose";
const Schema=mongoose.Schema;
const userSchema=new Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true,validate:{
        validator:function(v){
         return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
        },
        message:props=>`${props.value} is not a valid email`
    }},
    password:{type:String,required:true},
},{timestamps:true})
export default mongoose.model('User',userSchema)