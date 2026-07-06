const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const register = async (req,res)=>{
    try{
        const {name,email,password} = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                message:"USer already exists"
            });
        }
        const hashedpassword = await bcrypt.hash(password,10);
        const user=await User.create({
            name,
            email,
            password:hashedpassword
        });
        res.status(201).json({
            message:"User registered successfully",
            user
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

const login = async (req,res)=>{
    try{
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({
                message:"User not Found"
            });
        }

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({
                 message:"Invalid Password"
            });
        }

        const token = jwt.sign(
            {
                id:user._id

            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1d"
            }
        );
        res.status(200).json({
            message:"Login Successful",
            token
        });
    }catch(err){
        res.status(500).json({
            message:err.message
        });
    }
}
module.exports = {register,login};