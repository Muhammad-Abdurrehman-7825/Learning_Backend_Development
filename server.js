
const app = require('./src/app');   // Import the Express application instance from the app.js file
const connectDatabase = require('./src/db/db');   // Import the database connection function from the db.js file

connectDatabase();   // Call the function to connect to the database

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

