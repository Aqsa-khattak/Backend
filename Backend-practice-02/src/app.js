const express = require('express')
const noteModel = require("./models/note.model")

const app = express();
app.use(express.json());  //ek middleware use krengy wrna req.body mai data nhi ayga 


app.post('/notes' , async (req,res) => {

    const data = req.body    //req.body mai title er description ayga object ki form main

     await noteModel.create({

        title: data.title,
        description: data.description,

    })

    res.status(201).json({
        message: "note created"
    })
})


app.get('/notes' , async (req,res) => {

    const notes =  await noteModel.find()

    res.status(200).json({
        message: "notes fetched successfully",
        notes:notes
    })
})


app.delete('/notes/:id' , async (req, res) => {

    const id = req.params.id

    await noteModel.findOneAndDelete({
        _id: id,
    })

    res.status(200).json({
        message: "notes delete successfully",
    })
})


app.patch('/notes/:id' , async (req,res) => {
    const id = req.params.id

    const desc = req.body.description

    await noteModel.findOneAndUpdate(
        {
          _id: id,
        }, 
        {
          description: desc,
        })

        res.status(200).json({
            message: "note updated succesfully"
        })
})



module.exports = app