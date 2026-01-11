const express = require('express')
const userController = require('../controller/userController')
const userRoute = express.Router()
const multer = require('multer')
const { handler } = require('../middleware/ErrorHandler')

    const upload = multer({
        limits: { fileSize: 500000 },
        storage: multer.diskStorage({})
    })

userRoute.post('/signup', upload.single('file'), handler(userController.signup))
// userRoute.post('/login', userController.login)
userRoute.post('/login',handler(userController.login))

userRoute.put('/update-password', handler(userController.change_password))
userRoute.get('/profile', handler(userController.profile))

module.exports = userRoute