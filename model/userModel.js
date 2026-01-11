const mongoose=require('mongoose')

const userSchema=mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
    },
    email:{
        type:String,
        required:true,
        trim:true,
    },
    password:{
        type:String,
        required:true,
        trim:true,
    },
    secure_url:{
        type:String,
        required:true,
        trim:true,
    },
    public_id:{
        type:String,
        required:true,
        trim:true
    },
    bio:{
        type:String,
        required:true,
        trim:true
    },
     nickname:{
        type:String,
        required:true,
        trim:true
    },

},{
    timestamps:true
})

const User=mongoose.model("User",userSchema)

module.exports=User