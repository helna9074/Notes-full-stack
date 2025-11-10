import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/ContextProvider'
const ProtectedRoute = ({children}) => {
    const{user}=useAuth();
    const token=localStorage.getItem('token')
    if(token){
        return children
    }
  else if(!user){
        return <Navigate to="/login" replace/>
    }else if(!token){
          return <Navigate to="/login" replace/>
    }
    return children
}

export default ProtectedRoute
