const express = require('express');
const connectDB = require('./config/db');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const auth = require("./middleware/authMiddleware");
const coinRoutes = require('./routes/coinRoutes');
const marketRoutes = require("./routes/marketRoutes");
const app=express();

dotenv.config();
app.use(express.json());
app.use('/api/auth',authRoutes);
app.get('/',(req,res)=>{
    res.send('CoinGecko API Server is running!!');
});
app.get('/protected',auth,(req,res)=>{
    res.json({
        message:"Welcome",
        user:req.user
    });
});
app.use('/api/coins',coinRoutes);
app.use("/api/markets", marketRoutes);
connectDB();
app.listen(5000,()=>{
    console.log("Server started on port 5000");
});