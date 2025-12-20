const express = require('express');

const server = express();


server.use(express.json());


server.get('/',(req, res)=>{
    res.send("you are at root");
})

server.post('/',(req, res)=>{
    
    console.log(req.body);
    
    const obj = req.body;
    res.send("post req");


})





server.listen("9000", ()=>{
    console.log("server running on port no 9000");
    
})