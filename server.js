const express = require("express")
const app=express()

app.use(express.json())


app.get('/',(req,res)=>{
    res.send("third")
})



const notes=[
    // {
    //     title:'title 1',
    //     description: "description 1"
    // },

    // {
    //     title:'title 1',
    //     description: "description 1"
    // }
]

app.post('/notes',(req,res)=>{
    console.log(req.body);
    notes.push(req.body)
    res.send("note created")
})

app.get('/notes',(req,res)=>{

    res.send(notes)
    console.log(notes);
    
})






app.listen(3000 ,()=>{
    console.log("running");
    
})   