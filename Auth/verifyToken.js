const jwt = require('jsonwebtoken')

const verifyToken = (req, res, next) => {
    try {
        const token = req.headers.authorization.split(' ')[1]
        if (!token) {
            return res.status(401).json({ msg: 'token not found or invalid token' })
        }

        jwt.verify(token, process.env.SECRET_KEY, (err, user) => {
            if (err) {
                console.log(err)
            }
                req.userid = user.userData.id,
                req.role = user.userData.role,
                req.useremail = user.userData.email
            next()
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'internal server error' })
    }
}

module.exports = verifyToken