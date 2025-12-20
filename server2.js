const express = require('express');

const server = express();


// application level middleware

// server.use((req,res,next)=>{
//     // console.log("time", Date.now());
//     // next();


//     const user = true;

//     if(user){
//         console.log("time", Date.now());
//         next();
        
//     }
//     else{
//         res.send("pleazse login");
//     }
    
// })


function func1(req, res, next){
    console.log("Sagar middleware function");
    next();
    
}




server.get('/',(req, res)=>{
    res.send("you are at root");
})

server.post('/',func1,(req, res)=>{
    res.send("you are at root post request");
})





server.listen("9000", ()=>{
    console.log("server running on port no 9000");
    
})