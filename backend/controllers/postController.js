const Post = require('../models/postModel');

// @desc    Get all posts
// @route   GET /api/posts
const getPosts = async (req, res) => {
    const posts = await Post.find({}).populate('user', 'name').sort({ createdAt: -1 });
    res.json(posts);
};

// @desc    Get logged in user posts
// @route   GET /api/posts/myposts
const getMyPosts = async (req, res) => {
    const posts = await Post.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(posts);
};

// @desc    Get single post by ID
// @route   GET /api/posts/:id
const getPostById = async (req, res) => {
    const post = await Post.findById(req.params.id).populate('user', 'name');

    if (post) {
        res.json(post);
    } else {
        res.status(404).json({ message: 'Post not found' });
    }
};

// @desc    Create a post
// @route   POST /api/posts
const createPost = async (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ message: 'Please add a title and content' });
    }

    const post = new Post({
        title,
        content,
        user: req.user._id,
        image: req.file ? `uploads/${req.file.filename}` : undefined,
    });

    const createdPost = await post.save();
    res.status(201).json(createdPost);
};


// @desc    Delete a post
// @route   DELETE /api/posts/:id
const deletePost = async (req, res) => {
    const post = await Post.findById(req.params.id);

    if (post) {
        // Check if user owns the post
        if (post.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }
        await post.deleteOne();
        res.json({ message: 'Post removed' });
    } else {
        res.status(404).json({ message: 'Post not found' });
    }
};


module.exports = { getPosts, getMyPosts, createPost, deletePost, getPostById };