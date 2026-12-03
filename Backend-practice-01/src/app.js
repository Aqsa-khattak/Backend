////// create server here

const express = require('express');

const app = express()   //express() krty hi server ka instance create hogya ose app name ky variable mai store krdia

const notes = []

app.use(express.json());

app.post('/notes', (req, res) => {

    notes.push(req.body);

    res.status(201).json({
        message: "Note received",
    });
});

app.get('/notes' , (req,res) => {

    res.status(200).json({
        message: "notes fetched successfully!",
        notes:notes
    })
})

app.delete('/notes/:index' , (req,res) => {

    const idx = req.params.index

    delete notes[idx]

    res.status(200).json({
        message: "notes delete successfully!",
    })

})


app.patch('/notes/:index' , (req , res) => {

    const index = req.params.index
    const description = req.body.description

    notes[ index ].description = description

    res.status(200).json({
        message: "note update successfully"
    })

})



module.exports = app    //now export kiya taky ksi er file mai hum server ko start kr skhy