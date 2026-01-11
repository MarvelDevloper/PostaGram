const cors = require('cors')

const corsConfig = () => {
    return cors({
        origin: function (origin, callback) {
            const whitelist=['http://localhost:5000','https:localhost:5173']
            if (whitelist.indexOf(origin) !== -1 || !origin) {
                callback(null, true)
            } else {
                callback(new Error('Not allowed by CORS'))
            }
        },
        credentials: true,
        methods: ['POST','DELETE','PUT','PATCH','GET'],
        optionsSuccessStatus:204,
        maxAge:600,
        preflightContinue:false,
        allowedHeaders:['Content-Type','Authorization']
    })
}

module.exports=corsConfig