const { body } = require("express-validator");

const coinValidator = [

    body("name")
        .notEmpty()
        .withMessage("Coin name is required"),

    body("symbol")
        .notEmpty()
        .withMessage("Symbol is required"),

    body("price")
        .isNumeric()
        .withMessage("Price must be a number"),

    body("marketCap")
        .isNumeric()
        .withMessage("Market Cap must be a number"),

    body("category")
        .notEmpty()
        .withMessage("Category is required")

];

module.exports = coinValidator;