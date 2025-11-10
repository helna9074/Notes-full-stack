import jsonwebtoken from 'jsonwebtoken'

function verifyToken(req,res,next){
    try{
    const jwt=jsonwebtoken;
  const authHeader=req.headers['authorization']
  const token=authHeader&&authHeader.split(' ')[1]
  if(!token)
    return res.sendStatus(401).json({success:false,message:'unauthorized'})
    jwt.verify(token,process.env.Access_SECRET_KEY,(err,user)=>{
        if(err) return res. res.sendStatus(401);
        req.userId=user._id
      
       
        next();
    })
}catch(err){
    return res.status(500).json({success:false,message:"please login"})
}
}
export default verifyToken;