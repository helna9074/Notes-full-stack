import User from '../models/user.js'
import bcrypt from 'bcrypt'
import jsonwebtoken from 'jsonwebtoken'
   

 const jwt=jsonwebtoken;
export const SignUser=async(req,res,next)=>{
    try{
        const{name,email,password}=req.body;
        
        const userExitst=await User.findOne({email})
        if(userExitst){
            return res.status(400).json({error:true,message:"User already exsist"})
        }
        const hashpass=await bcrypt.hash(password,10)
       const newUser= new User({
            name,email,password:hashpass
        })


    await newUser.save()
    return res.status(200).json({success:true,message:'account is created'})
    }catch(err){
      console.log('errro in creating account')
      res.status(500).json({
        message:'error in adding user'
      })
    }
}
export const UserLogin=async(req,res,next)=>{
    try{
    const {email,password}=req.body;
    const user=await User.findOne({email})
    if(!user){
       return res.status(400).json({error:true,message:'user not exist'})
    }
    const passMatch=await bcrypt.compare(password,user.password)
    if(!passMatch){
        return res.status(400).json({error:true,message:"wrong credintial"})
    }

  const token=jwt.sign({_id:user._id},process.env.Access_SECRET_KEY,{expiresIn:'10d'})
   return res.status(200).json({success:true,message:'Login successful',token,user:user.name})
   

}catch(err){
    res.status(500).json({
        message:"Login failed"
    })
}
}
export const verifyUser=async(req,res,next)=>{
    try{
        return res.status(200).json({success:true,user:req.user})
    }catch(err){
     return res.status(500).json({success:false,message:'there is no user'})
    }
}