const uploadFile = require("../cloudinary/helper")
const Post = require("../model/postModel")
const Comment = require("../model/commentModel")
const { handler } = require("../middleware/ErrorHandler")

const postController = {
    addPost: handler(async (req, res) => {
        const userId = req.userid
        const { caption, description } = req.body

        if (!req.file) {
            throw new ErrorHandler.ApiError('file required', 400)
        }

        if (!caption || !description) {
            throw new ErrorHandler.ApiError('all fields required', 400)
        }

        const { public_id, secure_url } = await uploadFile(req.file.path)

        const post = new Post({
            userId: userId,
            secure_url,
            public_id,
            caption,
            description,
        })

        await post.save()
        return res.status(201).json({ msg: 'post created!' })

    }),
    getComments: handler(async (req, res) => {
        const postId = req.params.id

        const getCommentOnPost = await Comment.find({ postId: postId })

        if (getCommentOnPost.length === 0) {
            return res.status(400).json({ msg: 'not comments yet' })
        }

        return res.status(200).json({ comments: getCommentOnPost })
    }),
    deletePost: handler(async (req, res) => {
        const postId = req.params.id

        const existpost = await Post.findById(postId)

        if (!existpost) {
            throw new ErrorHandler.ApiError('post not exist', 400)
        }

        const deletePost = await Post.findByIdAndDelete(postId)
        const deleteComment = await Comment.findOneAndDelete({ postId: postId })

        if (deletePost && deleteComment) {
            throw new ErrorHandler.ApiError('post deleted', 400)
        }
        return res.status(400).json({ msg: 'failed to perform this action' })
    }),
    updatePost: handler(async (req, res) => {

    }),
    getPost: handler(async (req, res) => {

        const userId = req.userId

        const getPosts = await Post.findOne({ userId: userId })

        if (!getPosts) {
            throw new ErrorHandler.ApiError('post not available', 400)
        }
        return res.status(200).json({ posts: getPosts })
    }),
}


module.exports = postController