const express = require("express")
const app=express()

app.get('/',(req,res)=>{
    res.send("third")
})



const notes=[
    {
        title:'title 1',
        description: "description 1"
    },

    {
        title:'title 1',
        description: "description 1"
    }
]




app.listen(5137 ,()=>{
    console.log("running");
    
})   