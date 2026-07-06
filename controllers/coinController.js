const { validationResult } = require("express-validator");
const coin = require('../models/Coin');
const createCoin = async (req,res)=>{
    try{
        const errors = validationResult(req);

        if (!errors.isEmpty()) {

            return res.status(400).json({

                errors: errors.array()

            });

}
        const {name,symbol,price,marketCap,category}=req.body;
        const existingCoin = await coin.findOne({
            $or:[
                { name },
                { symbol }
            ]
        });
        if(existingCoin){
            return res.status(400).json({
                message:"Coin already exists"
            });
        }
        const Coin = await coin.create({
            name,
            symbol,
            price,
            marketCap,
            category,
            createdBy:req.user.id
        });
        res.status(201).json({
            message:"Coin created successfully",
            Coin
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

const getAllCoins = async (req,res)=>{
    try{
        // (initiall try)const coins = await coin.find();
        const { 
            search,
            category,
            sort,
            page=1,
            limit=5
            } =req.query;
        let query = {};
        //search
        if (search){
            query.$or = [
                {
                    name:{
                        $regex:search,
                        $options:"i"
                    }
                },{
                    symbol:{
                        $regex:search,
                        $options:"i"
                    }
                }
            ];
        }
        //filter
        if(category){
            query.category=category;
        }
        //sort
        let sortOption = {};
        if(sort){
            if(sort.startsWith("-")){
                sortOption[sort.substring(1)]=-1
            }
            else{
                sortOption[sort]=1
            }
        }
        //pagination
        const skip = (page-1)*limit;
        const coins = await coin.find(query).
                sort(sortOption)
                .skip(skip)
                .limit(Number(limit));
        res.status(200).json({
            total:coins.length,
            currentPage:Number(page),
            coins
    });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};


const getCoinByID = async (req,res)=>{
    try{
        const Coin = await coin.findById(req.params.id);
        if(!Coin){
            return res.status(404).json({
                message:"Coin not found"
            });
        }
        res.status(200).json(Coin);
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

const updateCoin = async (req,res)=>{
    try{
        const Coin = await coin.findByIdAndUpdate(req.params.id,
            req.body,{
                new:true,
                runValidators:true
        });
        if(!Coin){
            return res.status(404).json({
                message:"Coin not found"
            });
        }
        res.status(200).json({
            message:"Coin updated successfully",
            Coin
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

const deleteCoin = async (req,res)=>{
    try{
        const Coin = await coin.findByIdAndDelete(req.params.id);
        if(!Coin){
            return res.status(404).json({
                message:"Coin not found"
            });
        }
        res.status(200).json({
            message:"deleted successfully",
            Coin
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
    
};

module.exports = {createCoin,getAllCoins,getCoinByID,updateCoin,deleteCoin};