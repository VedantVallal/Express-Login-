const express = require('express')
const path = require("path")
const rootdir = require('../utility/path')
const home = express.Router();

home.get("/",(req,res,next)=>{
    res.sendFile(path.join(rootdir,"views","home.html"));
})

home.get("/login",(req,res,next)=>{
    res.sendFile(path.join(rootdir,"views","login.html"));
})

home.post("/success",(req,res,next)=>{
    res.sendFile(path.join(rootdir,"views","success.html"));
    res.send(`<h1>Thank You : ${req.body.username} </h1>`)
})
module.exports = home;