
const dotenv = require("dotenv");
dotenv.config();
const { ImageKit } = require("@imagekit/nodejs");

const ImageKitClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})

async function uploadFile(file){
    const result = await ImageKitClient.files.upload({
        file,
        fileName: "track_" + Date.now(),
        folder: "audion/tracks"
    })

    return result;
}

module.exports = { uploadFile };
