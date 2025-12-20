const express = require('express');

const server = express();

server.get('/',(req, res)=>{
    res.send("you are at root");
})


server.get('/product',(req, res)=>{
    res.send("these are product");
})


server.get('/user', (req, res)=>{
    res.send("you are at user");
})



server.post('/', (req, res)=>{
    res.send("values recieved");
})


server.patch('/', (req, res)=>{
    res.send("we have update your data");
})


server.delete('/', (req, res)=>{
    res.send("delete your data");
})



server.listen("9000", ()=>{
    console.log("server running on port no 9000");
    
})