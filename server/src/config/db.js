import mongoose from "mongoose";

export const connectDb = async ()=>{

    try{
        await mongoose.connect(process.env.URL)
        console.log("database connected")
    }catch(error){
        console.log("database not connected")
    }
}