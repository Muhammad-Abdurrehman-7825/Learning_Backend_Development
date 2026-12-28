
const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const router = express.Router();
const trackController = require("../controllers/track.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const multer = require("multer");

const upload = multer({
    storage: multer.memoryStorage()
})

router.post("/upload-track", authMiddleware.authArtist, upload.single("track"), trackController.createTrack);

router.post("/create-album", authMiddleware.authArtist, trackController.createAlbum);

router.get("/get-all-tracks", authMiddleware.authUser, trackController.getAllTracks);

router.get("/get-all-albums", authMiddleware.authUser, trackController.getAllAlbums);

router.get("/get-album/:albumId", authMiddleware.authUser, trackController.getAlbumById);

router.get("/get-track/:trackId", authMiddleware.authUser, trackController.getTrackById);




module.exports = router;
