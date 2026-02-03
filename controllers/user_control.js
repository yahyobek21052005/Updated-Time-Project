const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const {KEY} = require('../config/config')
const User = require('../db/modules/user')


async function registerUser(req,res){
    try{ 
        const {email, password} = req.body
        const salt = await bcrypt.genSalt()
        const hashPassword = await bcrypt.hash(password,salt)
        const user = await User.create({email,password:hashPassword})
        return res.status(201).json({message:'User registered successfully'})
    }
    catch(err){
        return res.status(500).json({message:'Couldnt register',error:err.message})
    }
}

async function loginUser(req,res){
    try{
        const {email, password} = req.body
        const user = await User.findOne({email:email})
        if(user === null){
            return res.status(500).json({message:'No user found with this email'})
        }
        const match = await bcrypt.compare(password,user.password)
        if(!match){
            return res.status(500).json({message:'Password is incorrect'})
        }
        const jwtToken = jwt.sign({id:user.id},KEY)
        return res.status(201).json({message:'Login successfull',token:jwtToken})
    }catch(err){
        return res.status(500).json({message:'Login unsuccessfull',error:err.message})
    }
}
module.exports = {registerUser, loginUser}




//use bcrypt to compare hashed password with plain password

// You must give it a function to run later when the file is ready.

// fs.readFile('db/user.json', 'utf-8', (err, data) => {
//   // this runs later
// })
// Promise version (fs/promises)
// It gives you a “ticket” (Promise). await pauses until the ticket is done.

// const data = await fs.readFile('db/user.json', 'utf-8')
// So fs/promises is just the same file read, but packaged in a way that works with await.

// If you want, tell me “show me the exact change in my file,” and I’ll point to the lines.

