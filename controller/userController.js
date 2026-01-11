const User = require("../model/userModel")
const uploadFile = require('../cloudinary/helper')
const bcrypt = require('bcryptjs')
const generaToken = require("../Auth/generateToken")
const ErrorHandler = require("../middleware/ErrorHandler")


const userController = {
    signup: ErrorHandler.handler(
        async (req, res) => {
            const { email, name, password, role, bio, nickname } = req.body

            if (!req.file) {
                throw new ErrorHandler.ApiError('file required!', 400)
            }

            if (!email || !name || !password || !role || !bio || !nickname) {
                throw new ErrorHandler.ApiError('all fields required!', 400)
            }

            const existUser = await User.findOne({ email: email })

            if (existUser) {
                throw new ErrorHandler.ApiError('account already exist!', 400)
            }

            const { public_id, secure_url } = await uploadFile(req.file.path)
            const hashpassword = await bcrypt.hash(password, 10)

            const user = new User({
                name: name,
                email: email,
                password: hashpassword,
                secure_url: secure_url,
                public_id: public_id,
                bio: bio,
                nickname: nickname,
                role: role || 'user'
            })

            await user.save()

            return res.status(201).json({ msg: "account created successfully!" })
        }
    ),

    login: ErrorHandler.handler(async (req, res) => {
        const { email, password } = req.body
        if (!email || !password) {
            // return res.status(400).json({ msg: "all fields required" })
            throw new ErrorHandler.ApiError('all fields required', 400)
        }

        const existUser = await User.findOne({ email: email })

        if (!existUser) {
            throw new ErrorHandler.ApiError('invalid email or password', 400)
        }

        const isValid = await bcrypt.compare(password, existUser.password)
        if (!isValid) {
            throw new ErrorHandler.ApiError('invalid email or password', 400)
        }

        const token = generaToken({ id: existUser._id, email: existUser.email, role: existUser.role })
        return res.status(200).json({ msg: 'login successful', token: token })
    }
    ),
    profile: async (req, res) => {
        try {
            const userId = req.userid

            const existUser = await User.findById(userId)

            if (!existUser) {
                return res.status(400).json({ msg: 'User not found' })
            }
            return res.status(200).json({ msg: existUser }).select('password')
        } catch (error) {
            console.log(error)
            return res.status(500).json({ msg: 'internal server error!' })
        }
    },

    change_password: ErrorHandler.handler(async (req, res) => {
        const userId = req.userid
        const { oldpassword, newpassword } = req.body

        if (!oldpassword || !newpassword) {
            throw new ErrorHandler.ApiError('all fields required', 400)
        }

        const existUser = await User.find(userId)

        const isValid = await bcrypt.compare(oldpassword, existUser.password)

        if (!isValid) {
            throw new ErrorHandler.ApiError('invalid email or password', 400)
        }

        const hashnewpassword = await bcrypt.hash(newpassword, 10)

        existUser.password = hashnewpassword

        existUser.save()
        return res.status(200).json({ msg: 'password updated successfully!' })
    }),
    signout: ErrorHandler.handler(async (req, res) => {
        try {
            //logic to be implement in future
        } catch (error) {
            console.log(error)
            return res.status(500).json({ msg: 'internal server error!' })
        }
    }),
}


module.exports = userController