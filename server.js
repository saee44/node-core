require("dotenv").config();
//start of the app where we create express object 
const userController= require('./controllers/userController')
const express=require('express')

//express is initated
const app=express()

//this line mean if client sends JSON data ,read it and put it into req.body
app.use(express.json())


const userRoutes = require('./routes/userRoutes')

//for every req that starts with users then send it to this route
//we can add other routes too for different features
app.use("/users",userRoutes);


//start server at 3000 and check for any requests
app.listen(3000,()=>{
    console.log("server started")
})