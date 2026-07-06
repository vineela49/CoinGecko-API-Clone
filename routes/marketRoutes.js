const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    createMarket,
    getAllMarkets,
    getMarketById,
    updateMarket,
    deleteMarket
} = require("../controllers/marketController");

router.post("/", auth, createMarket);

router.get("/", getAllMarkets);

router.get("/:id", getMarketById);

router.put("/:id", auth, updateMarket);

router.delete("/:id", auth, deleteMarket);

module.exports = router;