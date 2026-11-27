import 'dotenv/config'
import app from "./app.js";
import ConnectDB from './config/db.js';
import mongoose from 'mongoose';
const PORT = process.env.PORT


async function startServer(params) {
    try {
        await ConnectDB();
        app.listen(PORT ,()=>{
        console.log(`Tantu API running on port ${PORT}`)
    })
        
    } catch (error) {

        console.error("Server startup failed:",error.message);
        process.exit(1)
        
    }
}

startServer()



// app.listen(PORT ,()=>{
//     console.log("server is running")
// })