const dotenv = require('dotenv');   // Import the dotenv package to load environment variables from a .env file
dotenv.config();   // Load environment variables from the .env file
const mongoose = require('mongoose');

async function connectDatabase() {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log('Connected to the DataBase!');
}


module.exports = connectDatabase;
