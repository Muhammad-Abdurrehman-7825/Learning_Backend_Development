
const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const router = express.Router();
const trackController = require("../controllers/track.controller");
const multer = require("multer");

const upload = multer({
    storage: multer.memoryStorage()
})

router.post("/upload-track", upload.single("track"), trackController.createTrack);

router.post("/create-album", trackController.createAlbum);

module.exports = router;
