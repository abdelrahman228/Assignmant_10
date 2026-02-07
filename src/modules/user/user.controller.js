import { Router } from "express";
import { profile } from "./user.service.js";
import { successResponse } from "../../common/utils/index.js";
const router=Router()

router.get("/" , (req,res,next)=>{
    const account  = profile(req.query.id)
    return successResponse({res,data:{account}})
})
export default router