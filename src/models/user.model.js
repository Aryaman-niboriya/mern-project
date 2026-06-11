const mongoose = require("mongoose")


const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:[true, "user name already exists" ],
        required: true,
    },

    email:{
        type:String,
        unique:[true,"Account already exists with this email address"],
        required:true,

    },

    password:{
        type:String,
        required:true
    }
})

const usermodel = mongoose.model("user",userSchema)

module.exports= usermodel