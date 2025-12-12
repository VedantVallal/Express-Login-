const express = require('express');
const home = require("./Routes/Home");
const rootdir = require("./utility/path");
const path = require("path");
const app = express();

app.use(express.urlencoded({extended:true}));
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