const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    user_name:{
        type:String,
        required:true,
    },
    user_email:{
        type:String,
        required:true,
    },
    user_doB:{
        type:Date,
        required:true,
    },
    gender:{
      type:String,
      enum:['male','female'],
      default:'male',

    }
})

module.exports = mongoose.model('user_info',userSchema)