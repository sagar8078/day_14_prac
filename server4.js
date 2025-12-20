
const user = require('./userController');
const express = require('express');

const server = express();

server.use(express.json());

server.use('/user', user)

    

server.listen("8000",()=>{

    console.log("server running on port no 8000");
    
    })
