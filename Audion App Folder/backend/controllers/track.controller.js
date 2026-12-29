
const dotenv = require("dotenv");
dotenv.config();

const trackModel = require("../models/track.model");
const jwt = require("jsonwebtoken");
const { uploadFile } = require("../services/storage.services");

const albumModel = require("../models/album.model");

// Create/upload track function:
async function createTrack(req, res) {

    const token = req.cookies.LoginToken;


    const decoded = jwt.verify(token, process.env.JWT_SECRET);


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



}

// ---------------------------------------

// Create Album function:
async function createAlbum(req, res) {
    const token = req.cookies.LoginToken;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const { title, tracks } = req.body;

    const album = await albumModel.create({
        title,
        artist: decoded.id,
        tracks: tracks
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



}

// Get All tracks function:
async function getAllTracks(req, res) {
    const tracks = await trackModel.find().limit(10).populate("artist", "name username email");

    res.status(200).json({
        message: "All Tracks fetched successfully.",
        tracks: tracks
    })

}

// Get All Albums function:
async function getAllAlbums(req, res) {
    const albums = await albumModel.find().select("title artist").populate("artist", "name username email");

    res.status(200).json({
        message: "All Albums fetched successfully.",
        albums: albums
    })

}

// Get Album by Id function:
async function getAlbumById(req, res) {

    const albumId = req.params.albumId;

    const album = await albumModel.findById(albumId).populate("artist", "name username email").populate("tracks");

    return res.status(200).json({
        message: "Album fetched successfully!",
        album: album
    })

}

// Get track by Id function:
async function getTrackById(req, res) {
    const trackId = req.params.trackId;

    const track = await trackModel.findById(trackId);

    return res.status(200).json({
        message: "Track fetched successfully!",
        track: track
    })
}




module.exports = { createTrack, createAlbum, getAllTracks, getAllAlbums, getAlbumById, getTrackById, };
