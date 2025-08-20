const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getPosts, getMyPosts, createPost, deletePost, getPostById } = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');

// Multer storage configuration
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

// Multer upload middleware
const upload = multer({ storage });

router.route('/').get(getPosts).post(protect, upload.single('image'), createPost);
router.route('/myposts').get(protect, getMyPosts);
router.route('/:id').get(getPostById).delete(protect, deletePost);

module.exports = router;