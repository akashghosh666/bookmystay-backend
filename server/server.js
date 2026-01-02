import express from 'express';
import dotenv from 'dotenv';
import { connectDb } from './src/config/db.js';
import { userRouter } from './src/route/userRoute.js';
import roomRouter from './src/route/roomRoute.js';
dotenv.config()

connectDb()
const app = express()

const port = process.env.PORT||8001

app.use(express.json())

app.use("/user",userRouter)
app.use("/room",roomRouter)
app.listen(port,()=>{
    console.log("server connected")
})



