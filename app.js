const express = require('express');
const home = require("./Routes/Home");
const rootdir = require("./utility/path");
const path = require("path");
const app = express();

// For Body Parser 
app.use(express.urlencoded({extended:true}));

// for css 
app.use(express.static(path.join(rootdir,"public")))


app.use((req,res,next)=>{
    console.log(req.url,req.method);
    next();
})
app.use(home);
app.use((req,res,next)=>{
    res.sendFile(path.join(rootdir,"views","404.html"));
})
app.listen(3000,()=>{
    console.log("http://loocalhost:3000");
})