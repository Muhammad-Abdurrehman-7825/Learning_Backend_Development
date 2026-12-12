
const express = require('express');
const noteModel = require('./models/note.model');   // Import the note model from the note.model.js file

const app = express();      // Create a server instance of the Express application
app.use(express.json());

const notes = [];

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

app.get('/notes', (req, res)=> {
    res.status(200).json({
        message: 'Notes retrieved successfully',
        notes: notes
    })
});

app.delete('/notes/:index', (req, res) => {
    const index = req.params.index;
    
    delete notes[index];

    res.status(200).json({
        message: 'Note deleted successfully',
    })

});

app.patch('/notes/:index', (req, res ) =>{
    const index = req.params.index;
    const description = req.body.description;
    const title = req.body.title;


    notes[index].title = title;
    notes[index].description = description;

    res.status(200).json({
        message: 'Note updated successfully',
    })

})


module.exports = app;      // Export the Express application instance for use in other files






