const mongoose = require('mongoose')
const Schema = mongoose.Schema

const userSchema = new Schema({
    email:{
        unique:true,
        type:String,
        required:true
    },
    password:{
        min:6,
        type:String,
        required:true
    }
})

const User = mongoose.model('User',userSchema)
module.exports = User