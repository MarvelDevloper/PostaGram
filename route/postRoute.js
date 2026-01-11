const express = require('express')
const postController = require('../controller/postController')
const postRoute = express.Router()
const multer = require('multer')
const verifyToken = require('../Auth/verifyToken')
const { handler } = require('../middleware/ErrorHandler')

const upload = multer({
    limits: { fileSize: 500000 },
    storage: multer.diskStorage({})
})

postRoute.post('/add', verifyToken, upload.single('file'), handler(postController.addPost))
postRoute.get('/get-comment/:id', verifyToken, handler(postController.getComments))
postRoute.get('/get-post', verifyToken, handler(postController.getPost))
postRoute.delete('/delete/:id', handler(postController.deletePost))
postRoute.put('/update/:id', handler(postController.updatePost))

module.exports = postRoute