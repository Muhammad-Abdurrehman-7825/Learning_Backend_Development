
const mongoose = require('mongoose');

async function connectDatabase() {
    await mongoose.connect('mongodb+srv://maniqureshi264_db_user:tzIuwZrlhNJg2IlN@cluster-for-learning-ba.nnhlakq.mongodb.net/notesDB');

    console.log('Connected to the DataBase!');
}


module.exports = connectDatabase;
