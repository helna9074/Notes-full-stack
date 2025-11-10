import express from 'express'
import { SignUser, UserLogin, verifyUser } from '../Controllers/User.js';
import verifyToken from '../middleware/verifyToken.js';
import { addNote, deleteNote, editNote, getNote } from '../Controllers/Note.js';
const router=express.Router()

router.post('/register',SignUser)
router.post('/login',UserLogin)
router.get('/note',verifyToken,getNote)
router.post('/add-note',verifyToken,addNote)
router.delete('/delete-note/:id',deleteNote)
router.put('/edit-note/:id',editNote)
router.get('/verify',verifyToken,verifyUser)

console.log('call is getted')
// router.post('/login',LoginUser)



export const mainRouter=router;