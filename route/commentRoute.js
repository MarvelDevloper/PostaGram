const express=require('express')
const commentController = require('../controller/commentController')
const verifyToken = require('../Auth/verifyToken')
const { handler } = require('../middleware/ErrorHandler')
const commentRoute=express.Router()

commentRoute.post('/add/:id',verifyToken,handler(commentController.addComment))
commentRoute.delete('/delete/:id',verifyToken,handler(commentController.deleteComment))
commentRoute.put('/update/:id',verifyToken,handler(commentController.updateComment))


module.exports=commentRoute