const rateLimit=require('express-rate-limit')
const expressRatelimit = (time,limit) => {
   return rateLimit({
        windowMs: time, 
        limit: limit,
        message:'To Many request not allowed in one session try after 15 min',
        standardHeaders: 'draft-8',
        legacyHeaders: false,
        ipv6Subnet: 56,
    })
}

module.exports=expressRatelimit