const Market = require("../models/Market");

// CREATE
const createMarket = async (req, res) => {

    try {

        const market = await Market.create(req.body);

        res.status(201).json({
            message: "Market Created Successfully",
            market
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// GET ALL

const getAllMarkets = async (req, res) => {

    try {

        const markets = await Market.find().populate("coin");

        res.status(200).json(markets);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// GET ONE

const getMarketById = async (req, res) => {

    try {

        const market = await Market.findById(req.params.id).populate("coin");

        if (!market) {

            return res.status(404).json({
                message: "Market Not Found"
            });

        }

        res.status(200).json(market);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// UPDATE

const updateMarket = async (req, res) => {

    try {

        const market = await Market.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!market) {

            return res.status(404).json({
                message: "Market Not Found"
            });

        }

        res.status(200).json({
            message: "Market Updated Successfully",
            market
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// DELETE

const deleteMarket = async (req, res) => {

    try {

        const market = await Market.findByIdAndDelete(req.params.id);

        if (!market) {

            return res.status(404).json({
                message: "Market Not Found"
            });

        }

        res.status(200).json({
            message: "Market Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    createMarket,
    getAllMarkets,
    getMarketById,
    updateMarket,
    deleteMarket
};