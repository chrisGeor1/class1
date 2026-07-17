import express from "express";
import cors from  "cors";
import config from "./src/config/env.config.js";
import connectDB from "./src/config/db.js";

const server = express();

server.get("/health",(req,res) => {
    res.json("server is fully functional")
})

server.listen(config.port,async ()=>{
    await connectDB();
    console.info(`server running at http://localhost:${config.port}`)
})