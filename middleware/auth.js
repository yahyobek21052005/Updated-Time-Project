const {KEY} = require('../config/config')
const jwt = require('jsonwebtoken')
const User = require('../db/models/user')
async function authToken(req,res,next){
    const authHeader = req.headers['authorization']
    if(!authHeader){
        return res.status(400).json({message:'No Token is provided'})
    }
    const token = authHeader.slice(7)
    try{
        const decoded = jwt.verify(token,KEY) // this doesnt return true or false
        const user = await User.findOne(decoded.id)
        if(!user) {
            return res.status(500).json({message:'No user exist'})
        }
    }catch(err){
        return res.status(500).json({message:'Invalid Token',error:err.message})
    }
}
module.exports = {authToken}




//which user created this task





