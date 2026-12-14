
const express = require('express');
const noteModel = require('./models/note.model');   // Import the note model from the note.model.js file
const dotenv = require('dotenv');   // Import the dotenv package to load environment variables from a .env file
dotenv.config();   // Load environment variables from the .env file

const app = express();      // Create a server instance of the Express application
app.use(express.json());


// Create a new note
app.post('/notes', async (req, res) =>{
    // console.log(req.body);    
    const data = req.body;

    await noteModel.create({
        title: data.title,
        description: data.description
    });

    res.status(201).json({
        message: 'Note created successfully'
    });

});

// Get All notes
app.get('/notes', async (req, res)=> {

    const notes = await noteModel.find(); 

    res.status(200).json({
        message: 'Notes retrieved successfully',
        notes: notes
    })
});

// Get a single note by id
app.get('/notes/:id', async (req, res)=> {
    const id = req.params.id;

    const note = await noteModel.findById(id); 

    res.status(200).json({
        message: 'Note retrieved successfully',
        note: note
    })
});



// Delete a note by id
app.delete('/notes/:id', async (req, res) => {
    const id = req.params.id;

    await noteModel.findByIdAndDelete(id);

    res.status(200).json({
        message: 'Note deleted successfully',
    })

});


app.patch('/notes/:id', async (req, res ) => {
    const id = req.params.id;
    const Description = req.body.description;
    const Title = req.body.title;

    await noteModel.findByIdAndUpdate(id, {title: Title, description: Description});

    res.status(200).json({
        message: 'Note updated successfully',
    })

})


module.exports = app;      // Export the Express application instance for use in other files






