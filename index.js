const express=require('express')
const app=express()
const DBConnection=require('./DBConnection')
const userRoute = require('./route/userRoute')
const postRoute = require('./route/postRoute')
const commentRoute = require('./route/commentRoute')
const likeRoute = require('./route/likeRoute')
const corsConfig = require('./config/corsConfig')
app.use(express.urlencoded({extended:true}))
require("dotenv").config()
const {globalErrorHandler}=require('./middleware/ErrorHandler')
const expressRatelimit=require('./middleware/apiRatelimit')

app.use(express.json())

// DB connection 
DBConnection()
app.use(expressRatelimit(15*60*1000,100))
app.use(corsConfig())
app.use('/user',userRoute)
app.use('/post',postRoute)
app.use('/comment',commentRoute)
app.use('/user',likeRoute)
app.use(globalErrorHandler)

app.listen(process.env.PORT || 5000,()=>{
    console.log("Server Started")
})
function newFunction() {
    return './middleware/errorHandler'
}

