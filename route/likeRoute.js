const express=require('express')
const {like,dislike}=require('../controller/likeController')
const verifyToken = require('../Auth/verifyToken')
const { handler } = require('../middleware/ErrorHandler')
const likeRoute=express.Router()


likeRoute.post('/like/:id',verifyToken,handler(like))
likeRoute.put('/dislike/:id',verifyToken,handler(dislike))

module.exports=likeRoute