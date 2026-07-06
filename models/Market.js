const mongoose = require("mongoose");

const marketSchema = new mongoose.Schema({

    exchangeName: {
        type: String,
        required: true,
        trim: true
    },

    coin: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Coin",
        required: true
    },

    pair: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    volume24h: {
        type: Number,
        required: true
    },

    country: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Market", marketSchema);