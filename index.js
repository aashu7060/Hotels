// HTTP SERVER    
    
    
    // const http = require("http");
// const fs = require("fs");

// const myServer = http.createServer((req, res)=>{
//   const log = `${Date.now()}: ${req.url} New Req Received\n`
//   fs.appendFile("log.txt", log, (err, data)=>{
//     switch (req.url) {
//       case "/":
//         res.end("HomePage");
//         break;
//         case "/about":
//           res.end("I am aashu kushwaha");
//           break;
//           default:
//             res.end("404 Not Found");
//     }
//   })

// });
// myServer.listen(8000, ()=> console.log("Server Started !"));



// EXPRESS HANDLER


// const http = require("http");
// const express = require("express");

// const app = express();

// app.get("/", (req,res)=>{
// return res.send("Hello from Home Page");
// });

// app.get("/about",(req,res)=>{
// return res.send("Hello From About Page");
// });
// const myServer = http.createServer(app);

// myServer.listen(8000, ()=> console.log("Server Started!"));


// BUILDING REST API BY POSTMAN


const express = require("express");
const users = require("../MOCK_DATA.json");


const app = express();
const PORT = 8000;

//Routes
app.get("/", (req,res) =>{
    return res.send("Welcome to Home Page!");
})

app.get("/api/first_name", (req,res) =>{
    return res.json(users);
})

app.get("/api/users/:id", (req, res) =>{
    const id = Number(req.params.id);
    const user = users.find((user)=> user.id === id);
    return res.json(user);
});

app.listen(PORT, ()=> console.log( `server Started at ${PORT}` ))


