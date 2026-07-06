const express = require('express');
const coinValidator = require("../validators/coinValidator");
const router = express.Router();

const auth = require('../middleware/authMiddleware');
const {createCoin,getAllCoins,getCoinByID,updateCoin,deleteCoin} = require('../controllers/coinController');

router.post("/", auth, coinValidator, createCoin);
router.get("/", getAllCoins);

router.get("/:id",getCoinByID);
router.put("/:id", auth, updateCoin);
router.delete('/:id',auth,deleteCoin);
module.exports = router;