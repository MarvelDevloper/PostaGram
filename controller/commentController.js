const { handler } = require('../middleware/ErrorHandler')
const Comment = require('../model/commentModel')
const Post = require('../model/postModel')
const commentController = {
    addComment: handler(async (req, res) => {
        const postId = req.params.id
        const comment_UserId = req.userid

        const { comment_text } = req.body

        const existPost = await Post.findById(postId)
        if (!existPost) {
            throw new ErrorHandler.ApiError('post not exist', 400)

        }
        if (!comment_text) {
            throw new ErrorHandler.ApiError('all fields required', 400)

        }
        const comment = new Comment({
            postId: postId,
            comment_text: comment_text,
            comment_UserId: comment_UserId
        })

        await comment.save()
        return res.status(200).json({ msg: 'comment added' })
    }),
    deleteComment: handler(async (req, res) => {
        const comment_UserId = req.userid
        const postId = req.params.id

        if (!comment_UserId || !postId) {
            throw new ErrorHandler.ApiError('all fields required', 400)

        }
        const exitComment = await Comment.find({ postId: postId, comment_UserId: comment_UserId })

        if (!exitComment) {
            throw new ErrorHandler.ApiError('comment not exist', 400)

        }

        const deleteComment = await Comment.deleteOne({ postId: postId, comment_UserId: comment_UserId })

        if (!deleteComment) {
            throw new ErrorHandler.ApiError('comment not deleted', 400)
        }
        return res.status(200).json({ msg: 'comment deleted' })
    }),
    updateComment: handler(async (req, res) => {
        const comment_UserId = req.userid
        const postId = req.params.id
        const { comment_text } = req.body

        if (!comment_UserId || !postId) {
            throw new ErrorHandler.ApiError('all fields required', 400)

        }
        const exitComment = await Comment.find({ postId: postId, comment_UserId: comment_UserId })

        if (!exitComment) {
            throw new ErrorHandler.ApiError('comment not exist', 400)
        }

        const updateComment = await Comment.updateOne({ postId: postId, comment_UserId: comment_UserId }, { comment_text: comment_text }, { new: true })

        if (!updateComment) {
            throw new ErrorHandler.ApiError('comment not updated', 400)
        }
        return res.status(200).json({ msg: 'comment updated', comment: updateComment })
    })
}

module.exports = commentController