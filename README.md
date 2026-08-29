# mongodb connection method 1

### src/constants.js ->
```jsx
export const DB_NAME = "Backend"
```

### src/index.js -> 

```jsx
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
```

# method 2 most useded in Production 

### src/db/index.js ->

```jsx
import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
    try {
        // mongoose return object
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`);
        console.log(`\n Mongodb connected !! DB HOST: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.log("MONOGODB connection error",error);
        process.exit(1);
    }
}

export default connectDB
```


### app.js -> 

```jsx
import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
}))
export {app}

```

### constants.js

```jsx
export const DB_NAME = "Backend"
```

### src/index.js

```jsx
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

```