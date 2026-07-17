import mongoose from "mongoose";
import config from "./env.config.js";

export default async function  (){

    try{
        await mongoose.connect(config.dbUrl)
        console.log("connected successfully")
    }
    catch(error){
        console.log(error)
        process.exit(1) 
    }
}