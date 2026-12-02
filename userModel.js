const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    uname:{
        type:String,
        unique:true,
        required:true
    },

    email:{
        type:String,
        unique:true,
        required:true
    },
    
    password:{
        type:String,
        required:true
    }
    
},{
    timestamps:true
})

const userModel = mongoose.model("User_Test",userSchema)

module.exports = userModel