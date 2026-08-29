// require('dotenv').config({path: './env'}); // method 1
import dotenv from "dotenv"
import connectDB from "./db/index.js";

dotenv.config({
    path: './env'
})

connectDB()












/*
import mongoose from "mongoose"
import { DB_NAME } from "./constants.js";
import "dotenv/config";

import express from "express"

const app = express();

;(async()=>{
    try{
        
       await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
       app.on("error", (error)=>{
        console.log("Error:", error);
        throw error
       })
       app.listen(process.env.PORT, ()=>{
        console.log(`App is listen on port : ${process.env.PORT}`)
       })
    } catch (error){
        console.log("ERROR: ",error);
        throw error
    }
})()
*/