import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import userRoute  from './routes/userRoute.js';
import mongoose from "mongoose"

dotenv.config();

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err))

const app= express();

app.use(cors());
app.use(express.json());
app.use('/bankloan/user', userRoute);

app.listen(process.env.PORT,()=>{
    console.log("This is the server!");
})