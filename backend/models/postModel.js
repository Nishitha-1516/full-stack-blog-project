const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  title: { type: String, required: true },
  content: { type: String, required: true },
  image: { type: String }, // Path to the image
}, { timestamps: true });

const Post = mongoose.model('Post', postSchema);
module.exports = Post;