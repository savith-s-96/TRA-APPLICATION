const express=require('express')
const app=express()
require('dotenv').config()
const port=process.env.PORT || 3000
const cors=require('cors')
const {Server}=require('socket.io')
const http=require('http')
const path = require("path");
const taskRouter=require('./src/api/routers/taskRouter')
require("./src/workers/emailDispatchWorker")
require("./src/workers/imageUploadWorker")
require("./src/workers/taskProcessWorker")
const initTables=require('./src/models/initTables')

// middlewares
app.use(express.json())
app.use(cors())
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "./uploads")));

// database connection
initTables().then(()=>console.log("Database connected")).catch(err=>console.error(err.message))

// web socket 
const server=http.createServer(app)
const io = new Server(server, { cors: { origin: '*' } });
global.io=io

// home page
app.get("/",(req,res)=>{
    res.send("Welcome to home page")
})

// task router
app.use('/api',taskRouter)

server.listen(port,()=>{
    console.log('Server is listening on '+port)
})