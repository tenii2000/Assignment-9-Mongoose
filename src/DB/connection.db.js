import mongoose from "mongoose";
import { DB_URI } from "../../config/config.service.js";
export const authenticateDB=async()=>{
    try {
        await mongoose.connect(DB_URI,{serverSelectionTimeoutMS:10000})
        console.log(`DB is connected successfully 🔑`)
        
    } catch (error) {
        console.log(`Fail to connect on DB..🔏 ${error}`)
        
    }

}