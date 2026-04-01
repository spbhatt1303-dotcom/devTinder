const express = require('express')

const app = express()

app.use("/test",(req,res)=>{
   res.send("hello from server")
})

app.use("/sp",(req,res)=>{
    res.send("sp is here")
})

app.use("/",(req,res)=>{
    res.send("Home page")
})



app.listen(7000,()=>{
    console.log("Server app.js is running on pport 7000")
});