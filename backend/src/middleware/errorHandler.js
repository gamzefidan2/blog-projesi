'use strict';

/**
 * Global Hata Yönetimi Middleware
 *
 * Express'in 4 parametreli (err, req, res, next) hata middleware'i.
 * Controller'larda next(err) ile yönlendirilen tüm hatalar buraya düşer.
 * Uygulamanın çökmesini engeller, istemciye net JSON hata yanıtı döner.
 */
function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
    const isDev = process.env.NODE_ENV === 'development';

    // Konsola detaylı loglama
    console.error('[ERROR]', {
        message: err.message,
        stack: isDev ? err.stack : '(gizlendi)',
        path: req.path,
        method: req.method,
    });

    const statusCode = err.statusCode || 500;
    const message =
        statusCode === 500 && !isDev
            ? 'Sunucu tarafında beklenmeyen bir hata oluştu.'
            : err.message || 'Bilinmeyen hata.';

    return res.status(statusCode).json({
        success: false,
        message,
    });
}

/**
 * 404 Yakalayıcı
 * Tanımlı hiçbir route'a uymayan istekler için çağrılır.
 */
function notFoundHandler(req, res) {
    return res.status(404).json({
        success: false,
        message: `'${req.method} ${req.originalUrl}' endpoint'i bulunamadı.`,
    });
}

module.exports = { errorHandler, notFoundHandler };
