
const dotenv = require('dotenv');   // Import the dotenv package to load environment variables from a .env file
const app = require('./src/app');   // Import the Express application instance from the app.js file
const connectDatabase = require('./src/db/db');   // Import the database connection function from the db.js file

dotenv.config();   // Load environment variables from the .env file

connectDatabase();   // Call the function to connect to the database

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

