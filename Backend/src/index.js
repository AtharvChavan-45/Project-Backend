// require('dotenv').config({path: './env'}); // method 1
import dotenv from "dotenv"
import connectDB from "./db/index.js";

dotenv.config({
    path: './env'
})

connectDB()
.then(()=>{
    app.on("error", (error)=>{ // listen for an event
        console.log("Error  :", error);// here "error" -> this is event Whenever an error event happens, execute this callback.
        throw error; //I received this error, but I don’t want to silently ignore it. Throw it again
    })
    const PORT = process.env.PORT || 8000;
    app.listen(PORT, "0.0.0.0",() => {
        console.log(`Server Running at port: ${process.env.PORT}`);

    } )
})
.catch((err) => {
    console.log("MONGO db connection failed !!!", err);
})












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