const mongoose = require('mongoose')

const postSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    caption: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    secure_url: {
        type: String,
        required: true,
    },
    public_id: {
        type: String,
        required: true,
    },
    like_count: {
        type: Number, 
        default: 0
    }
}, {
    timestamps: true
})

const Post = mongoose.model("Post", postSchema)

module.exports = Post