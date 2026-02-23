'use strict';

const Post = require('../models/Post');

// ─── GET /api/posts ─────────────────────────────────────────────────────────
async function getAllPosts(req, res, next) {
    try {
        const posts = await Post.findAll();
        return res.status(200).json({ success: true, data: posts });
    } catch (err) {
        next(err);
    }
}

// ─── GET /api/posts/:id ──────────────────────────────────────────────────────
async function getPostById(req, res, next) {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            return res.status(400).json({ success: false, message: 'Geçersiz ID formatı.' });
        }

        const post = await Post.findById(id);
        if (!post) {
            return res.status(404).json({ success: false, message: 'Post bulunamadı.' });
        }

        return res.status(200).json({ success: true, data: post });
    } catch (err) {
        next(err);
    }
}

// ─── POST /api/posts ─────────────────────────────────────────────────────────
async function createPost(req, res, next) {
    try {
        const { title, summary, content } = req.body;

        if (!title?.trim() || !summary?.trim() || !content?.trim()) {
            return res.status(400).json({
                success: false,
                message: 'title, summary ve content alanları zorunludur ve boş olamaz.',
            });
        }

        const newPost = await Post.create({
            title: title.trim(),
            summary: summary.trim(),
            content: content.trim(),
        });

        return res.status(201).json({ success: true, data: newPost });
    } catch (err) {
        next(err);
    }
}

// ─── PUT /api/posts/:id ───────────────────────────────────────────────────────
async function updatePost(req, res, next) {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            return res.status(400).json({ success: false, message: 'Geçersiz ID formatı.' });
        }

        const { title, summary, content } = req.body;

        if (!title?.trim() || !summary?.trim() || !content?.trim()) {
            return res.status(400).json({
                success: false,
                message: 'title, summary ve content alanları zorunludur ve boş olamaz.',
            });
        }

        const updated = await Post.update(id, {
            title: title.trim(),
            summary: summary.trim(),
            content: content.trim(),
        });

        if (!updated) {
            return res.status(404).json({ success: false, message: 'Güncellenecek post bulunamadı.' });
        }

        return res.status(200).json({ success: true, data: updated });
    } catch (err) {
        next(err);
    }
}

// ─── DELETE /api/posts/:id ───────────────────────────────────────────────────
async function deletePost(req, res, next) {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            return res.status(400).json({ success: false, message: 'Geçersiz ID formatı.' });
        }

        const deleted = await Post.remove(id);
        if (!deleted) {
            return res.status(404).json({ success: false, message: 'Silinecek post bulunamadı.' });
        }

        return res.status(200).json({
            success: true,
            data: { message: 'Post başarıyla silindi.' },
        });
    } catch (err) {
        next(err);
    }
}

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost };
