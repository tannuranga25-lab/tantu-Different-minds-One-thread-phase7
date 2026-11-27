import mongoose from "mongoose"
// import dotenv from 'dotenv'

// dotenv.config()

const ConnectDB=async()=>{
  try{
     const mongoURI = process.env.MONGODB_URI;
   if(!mongoURI){
    throw new Error("MONGODB_URI is missing in .env")
   }

   await mongoose.connect(mongoURI)
   console.log(" MongoDB connected successfully");
}
   catch(error){
    console.error("MongoDB connection failed",error.message);
    throw error;

}


}

export default ConnectDB

