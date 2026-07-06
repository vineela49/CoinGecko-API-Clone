const mongoose = require('mongoose');
const coinSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true,
        uppercase:true,
        trim:true
    },
    symbol:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    price:{
        type:Number,
        required:true,
    },
    marketCap:{
        type:Number,
        required:true,
    },
    category:{
        type:String,
        required:true,
        trim:true
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
},{
        timestamps:true
});
module.exports = mongoose.model("Coin",coinSchema);