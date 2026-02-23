'use strict';

const { Router } = require('express');
const {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
} = require('../controllers/postsController');

const router = Router();

// GET    /api/posts        → Tüm postları listele
// POST   /api/posts        → Yeni post oluştur
router.route('/').get(getAllPosts).post(createPost);

// GET    /api/posts/:id    → Tek post getir
// PUT    /api/posts/:id    → Postu güncelle
// DELETE /api/posts/:id    → Postu sil
router.route('/:id').get(getPostById).put(updatePost).delete(deletePost);

module.exports = router;
