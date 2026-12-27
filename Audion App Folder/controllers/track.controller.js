
const dotenv = require("dotenv");
dotenv.config();

const trackModel = require("../models/track.model");
const jwt = require("jsonwebtoken");
const { uploadFile } = require("../services/storage.services");

const albumModel = require("../models/album.model");


async function createTrack(req, res) {

    const token = req.cookies.LoginToken;

    if (!token) {
        return res.status(401).json({ message: "You are not authorized" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.role !== "artist") {
            return res.status(403).json({ message: "You are not allowed to create Track. Only artists can create track." });
        }


        const { title } = req.body;
        const file = req.file;

        const result = await uploadFile(file.buffer.toString("base64"));

        const track = await trackModel.create({
            uri: result.url,
            title,
            artist: decoded.id
        });

        res.status(201).json({
            message: "Track created successfully",
            track: {
                id: track._id,
                uri: track.uri,
                title: track.title,
                artist: track.artist
            }
        });

    } catch (err) {
        return res.status(500).json({ message: "Failed to create track.", err });
    }

}

// ---------------------------------------

async function createAlbum(req, res) {
    const token = req.cookies.LoginToken;

    if (!token) {
        return res.status(401).json({ message: "You are not authorized." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.role !== "artist") {
            return res.status(401).json({ message: "You don't have permisson to create an album. Only artist can create an album." });
        }

        const { title, trackIds } = req.body;

        const album = await albumModel.create({
            title,
            artist: decoded.id,
            tracks: trackIds
        });

        res.status(201).json({
            message: "Album created successfully!",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                tracks: album.tracks
            }
        });

    } catch (err) {
        console.error(err);
        return res.status(401).json({ message: "You are not authorized." });
    }

}



module.exports = { createTrack, createAlbum };
