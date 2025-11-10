import axios from "axios";
import {  createContext,useContext } from "react";
import { useState,useEffect } from "react";
import React from 'react'
const authContext=createContext();



const ContextProvider = ({children}) => {
      
    const[user,setUser]=useState(null)
   
     const login=(user)=>{
        setUser(user)
       }
    useEffect(()=>{
        const verifyUser=async()=>{
            try{
           const res= await axios.get('http://localhost:5000/api/verify',{
            headers:{
                Authorization:`Bearer ${localStorage.getItem('token')}`
            }
           })
        if(res.data.success){
            setUser(res.data.user)
        }else if(!res.data.sucess){
            settokenCheck(res.data.message)
            setUser(null)
        }
        
    }catch(error){
       console.log('error in verification',error)
    }
    }
    verifyUser();
    },[])
  const  handlerLogout=()=>{
        localStorage.removeItem('token')
        setUser(null)


    }


  return (
    
        <authContext.Provider value={{user,login,handlerLogout}}>
            {children}
        </authContext.Provider>
      
    
  )
}
export const useAuth=()=>useContext(authContext)
export default ContextProvider

    