const { handler } = require("../middleware/ErrorHandler")
const Like = require("../model/likeModel")
const Post = require("../model/postModel")


exports.like = handler(async (req, res) => {

    const userId = req.userid
    const postId = req.params.id

    if (!userId || !postId) {
        throw new ErrorHandler.ApiError('all fields required', 400)

    }

    // prevent duplicate like
    const alreadyLiked = await Like.findOne({
        postId,
        like_UserId: userId
    })

    if (alreadyLiked) {
        throw new ErrorHandler.ApiError('already liked', 400)

    }

    // create like
    await Like.create({
        postId,
        like_UserId: userId
    })

    // increment post like_count
    await Post.findByIdAndUpdate(
        postId,
        { $inc: { like_count: 1 } }
    )

    return res.status(200).json({ msg: "Post liked" })

}),

    exports.dislike = handler(async (req, res) => {
        const userId = req.userid
        const postId = req.params.id

        if (!userId || !postId) {
            throw new ErrorHandler.ApiError('all fields required', 400)

        }

        // remove like
        const deleted = await Like.findOneAndDelete({
            postId,
            like_UserId: userId
        })

        if (!deleted) {
            throw new ErrorHandler.ApiError('post not deleted yet', 400)

        }

        // decrement like_count safely
        await Post.findOneAndUpdate(
            { _id: postId, like_count: { $gt: 0 } },
            { $inc: { like_count: -1 } }
        )

        return res.status(200).json({ msg: "Post disliked" })
})
