import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import  mongoose  from 'mongoose';
import {mainRouter} from './Routes/mainRouter.js';


dotenv.config()
process.on("uncaughtException", (err) => {
  console.log("Uncaught error:", err);
});
const app=express();
const PORT=process.env.PORT
app.use(express.json()) //convert into jsobj
app.use(
    cors({
        origin:'*'
    })
)

mongoose.connect(process.env.DB_URL)
.then(()=>console.log('data base is connected'))
.catch((err)=>console.log('error in connecting db',err.message))

app.use('/api',mainRouter)

app.listen(PORT,()=>{
    console.log('server running on the port')
})
console.log(PORT)
