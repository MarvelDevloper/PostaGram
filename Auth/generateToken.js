const jwt  = require("jsonwebtoken")
require('dotenv').config()

const generaToken=(userData)=>{
    try {
        const token=jwt.sign({userData},process.env.SECRET_KEY,{expiresIn:'1d'})
        return token
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'internal server error'})
    }
}

module.exports=generaToken