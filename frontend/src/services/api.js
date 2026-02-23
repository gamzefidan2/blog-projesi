const BASE_URL = import.meta.env.VITE_API_URL || '/api'

/**
 * Temel fetch wrapper — JSON ayrıştırma ve hata yönetimi
 */
async function request(endpoint, options = {}) {
    const url = `${BASE_URL}${endpoint}`
    const config = {
        headers: { 'Content-Type': 'application/json' },
        ...options,
    }

    const response = await fetch(url, config)
    const data = await response.json()

    if (!response.ok) {
        // Backend'den gelen hata mesajını fırlat
        throw new Error(data.message || `HTTP ${response.status} hatası`)
    }

    return data.data
}

/* ─── Posts API ──────────────────────────────────────────────── */

/** Tüm blog yazılarını listeler */
export const getPosts = () => request('/posts')

/** ID'ye göre tek blog yazısı getirir */
export const getPostById = (id) => request(`/posts/${id}`)

/** Yeni blog yazısı oluşturur */
export const createPost = (body) =>
    request('/posts', { method: 'POST', body: JSON.stringify(body) })

/** Mevcut blog yazısını günceller */
export const updatePost = (id, body) =>
    request(`/posts/${id}`, { method: 'PUT', body: JSON.stringify(body) })

/** Blog yazısını siler */
export const deletePost = (id) =>
    request(`/posts/${id}`, { method: 'DELETE' })
