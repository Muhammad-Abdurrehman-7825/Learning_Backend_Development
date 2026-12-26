
const mongoose = require("mongoose");

const trackSchema = new mongoose.Schema({
    uri: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    }

});

const trackModel = mongoose.model("track", trackSchema);
module.exports = trackModel;
