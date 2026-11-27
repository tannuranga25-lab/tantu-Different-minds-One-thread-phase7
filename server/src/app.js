import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js'




const app = express()
app.use(cors())
app.use(express.json())

// authentication routes
app.use('/api/auth',authRoutes);
app.get('/api/health',(req,res)=>{
    res.status(200).json({
        success: true,
        message:"Tantu API is running"
    });
})

export default app