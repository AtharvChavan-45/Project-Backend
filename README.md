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
