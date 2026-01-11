const mongoose=require('mongoose')
const commentSchema=mongoose.Schema({
    postId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"Post"
    },
    comment_text:{
        type:String,
        required:true,
    },
    comment_UserId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
},{
    timestamps:true
})

const Comment=mongoose.model("Comment",commentSchema)
module.exports=Comment