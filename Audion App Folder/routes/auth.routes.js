
const express = require("express");
const router = express.Router();
const { registerUser, loginUser, logoutUser } = require("../controllers/auth.controller");
const { registerUserValidation } = require("../middlewares/validation.middleware");


router.post("/register", registerUserValidation, registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

module.exports = router;
