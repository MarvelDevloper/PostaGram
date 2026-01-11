const mongoose=require('mongoose')

const likeSchema=mongoose.Schema({
    total_likes:{
        type:Number,
        default:0,
    },
    postId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"Post"
    },
    like_UserId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
    }
},{
    timestamps:true
})

const Like=mongoose.model('Like',likeSchema)

module.exports=Like