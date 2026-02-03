require('dotenv').config()
const express = require('express')
const app = express()
const {PORT} = require('./config/config')
const {dburi} = require('./config/config')
const mongoose = require('mongoose')

mongoose.connect(dburi)
 .then(()=>{app.listen(PORT,()=>{
    console.log('Server is on '+PORT)
})})
 .catch((err)=>{console.log(err)})

const taskRoute = require('./routers/task.route')
const userRoute = require('./routers/user.route')

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use('/tasks',taskRoute)
app.use('/users',userRoute)



