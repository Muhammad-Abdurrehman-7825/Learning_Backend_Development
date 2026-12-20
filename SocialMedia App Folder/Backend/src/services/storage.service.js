
const ImageKit = require("@imagekit/nodejs");

const imagekit = new ImageKit({

    privateKey: process.env.ImageKit_Private_Key
    
});

async function uploadFile(buffer){
    console.log("Buffer received in uploadFile:", buffer);
    const result = await imagekit.files.upload({
        file: buffer.toString('base64'),
        fileName: "image.jpg"
    });
    return result;
}


module.exports = uploadFile;


