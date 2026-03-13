function isAdmin(req,res,next){
    if(req.user.role !== "admin"){
        return res.status(403).json({
            message:"access denied, user's not admin"
        })
    }
    next()
}

module.exports = isAdmin;