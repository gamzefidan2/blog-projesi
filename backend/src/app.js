'use strict';

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { initializeDatabase } = require('./db/database');
const postsRouter = require('./routes/postsRoutes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3001;

// ─── CORS Yapılandırması ─────────────────────────────────────────────────────
const allowedOrigins = [
    'http://localhost:5173',  // Vite dev server
    'http://localhost:80',    // Nginx (Docker production)
    'http://localhost',       // Nginx (port belirtilmeksizin)
];

app.use(
    cors({
        origin: (origin, callback) => {
            // Postman / curl gibi origin göndermeyen araçlara da izin ver
            if (!origin || allowedOrigins.includes(origin)) {
                callback(null, true);
            } else {
                callback(new Error(`CORS: '${origin}' kökenine izin verilmiyor.`));
            }
        },
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    })
);

// ─── Body Parser ─────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Sağlık Kontrolü ─────────────────────────────────────────────────────────
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        data: { status: 'OK', timestamp: new Date().toISOString() },
    });
});

// ─── API Rotaları ─────────────────────────────────────────────────────────────
app.use('/api/posts', postsRouter);

// ─── 404 Yakalayıcı ──────────────────────────────────────────────────────────
app.use(notFoundHandler);

// ─── Global Hata Yakalayıcı ──────────────────────────────────────────────────
app.use(errorHandler);

// ─── Sunucuyu Başlat ─────────────────────────────────────────────────────────
async function startServer() {
    try {
        // DB'yi hazırla (tablo oluştur + seed) — sql.js async
        await initializeDatabase();

        app.listen(PORT, () => {
            console.log(`\n🚀 Sunucu çalışıyor: http://localhost:${PORT}`);
            console.log(`📋 API Endpoint'leri:`);
            console.log(`   GET    http://localhost:${PORT}/api/posts`);
            console.log(`   GET    http://localhost:${PORT}/api/posts/:id`);
            console.log(`   POST   http://localhost:${PORT}/api/posts`);
            console.log(`   PUT    http://localhost:${PORT}/api/posts/:id`);
            console.log(`   DELETE http://localhost:${PORT}/api/posts/:id`);
            console.log(`   GET    http://localhost:${PORT}/health\n`);
        });
    } catch (err) {
        console.error('[FATAL] Sunucu başlatılamadı:', err.message);
        process.exit(1);
    }
}

startServer();

module.exports = app;
