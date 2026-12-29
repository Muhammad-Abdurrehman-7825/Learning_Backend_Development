
const { body, validationResult } = require("express-validator");

async function validateResult(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            errors: errors.array()
        });
    }

    next();
}


const registerUserValidation = [
    body("name")
        .isString()
        .withMessage("Name must be a string.")
        .isLength({ min: 3, max: 30 })
        .withMessage("Name must be between 3 - 30 characters."),


    body("username")
        .isString()
        .withMessage("Username must be a string.")
        .isLength({ min: 3, max: 30 })
        .withMessage("Username must be between 3 - 30 characters."),

    body("email")
        .isEmail()
        .withMessage("Enter a valid email address."),

    body("password")
        .isString()
        .withMessage("Password must be a string.")
        .isLength({ min: 4, max: 18 })
        .withMessage("Password must be between 4 - 18 characters."),


    validateResult

]






module.exports = { registerUserValidation };

