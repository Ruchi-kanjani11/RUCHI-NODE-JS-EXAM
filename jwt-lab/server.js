import express from "express";
import db from "./configs/db.js";
import UserRouter from "./routes/UserRouter.js";
import bodyParser from "body-parser";
import User from "./models/UserModel.js";


const port=process.env.PORT||8081;

export const app=express();
app.use(bodyParser.json());


app.use('/api/User',UserRouter);

app.listen(port,(err)=>{
    if(err){
        console.log(err.message);
    }
    else{
        console.log("Server Started");
        console.log(`http:localhost:${port}`);
    }
})