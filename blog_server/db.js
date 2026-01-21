const mongoose = require('mongoose')

mongoose.connect('mongodb://127.0.0.1:27017/blog_db')

mongoose.connection.on('connected',()=>{
    console.log("Database Connected Successfully")
})

mongoose.connection.on('error',(err)=>{
    console.log("Error occured while DB connection",err)
})


module.exports = mongoose