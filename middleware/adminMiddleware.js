const adminMiddleware=(req,res,next)=>{
    if(!req.userid==='admin'){
        return res.status(401).json({msg:'you are not authorized to perform this action'})
    }
    next()
}

module.exports=adminMiddleware