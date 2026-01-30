import { Router } from "express";
import {authMiddleware} from '../../middleware/auth_middleware/auth.middleware.js'

import { successResponse } from "../../common/utils/response/success.response.js";
import { updateUser ,deleteUser,getUser} from "./user.service.js";

const router=Router()
//update user
router.patch("/" ,authMiddleware ,async(req,res,next)=>{
    const result=await updateUser({userId:req.user.userId,updates:req.body}) 
    return successResponse({res,message:"User Updated",data:result})
})
router.delete("/" ,authMiddleware ,async(req,res,next)=>{
    const result=await deleteUser({userId:req.user.userId}) 
    return successResponse({res,message:"User deleted"})
})
router.get("/" ,authMiddleware ,async(req,res,next)=>{
    const result=await getUser({userId:req.user.userId}) 
    return successResponse({res,message:"User data",data:result})
})

export default router