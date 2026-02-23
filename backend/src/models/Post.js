'use strict';

const { getDb, persistToDisk } = require('../db/database');

/**
 * sql.js sonuç setini nesne dizisine dönüştürür
 * @param {import('sql.js').QueryExecResult[]} results
 */
function toObjects(results) {
    if (!results || results.length === 0) return [];
    const { columns, values } = results[0];
    return values.map((row) => {
        const obj = {};
        columns.forEach((col, i) => { obj[col] = row[i]; });
        return obj;
    });
}

/**
 * Tüm postları döner (liste için content hariç tutulur)
 */
async function findAll() {
    const db = await getDb();
    const results = db.exec(
        'SELECT id, title, summary, created_at, updated_at FROM posts ORDER BY created_at DESC'
    );
    return toObjects(results);
}

/**
 * ID'ye göre tek post döner (content dahil)
 * @param {number} id
 */
async function findById(id) {
    const db = await getDb();
    // sql.js BigInt sorununu \u00f6nlemek i\u00e7in id'yi number'a \u00e7evir
    const results = db.exec(
        'SELECT id, title, summary, content, created_at, updated_at FROM posts WHERE id = ' + Number(id)
    );
    const rows = toObjects(results);
    return rows[0] || null;
}

/**
 * Yeni post oluşturur, oluşturulan kaydın tamamını döner
 * @param {{ title: string, summary: string, content: string }} data
 */
async function create({ title, summary, content }) {
    const db = await getDb();
    db.run(
        `INSERT INTO posts (title, summary, content) VALUES (?, ?, ?)`,
        [title, summary, content]
    );
    // Son eklenen satırın ID'sini al (BigInt güvenli Number dönüşümü)
    const idResult = db.exec('SELECT last_insert_rowid() AS id');
    const rawId = idResult[0].values[0][0];
    const id = Number(rawId);
    persistToDisk();
    return findById(id);
}

/**
 * Mevcut postu günceller, güncel kaydı döner
 * @param {number} id
 * @param {{ title: string, summary: string, content: string }} data
 */
async function update(id, { title, summary, content }) {
    const db = await getDb();
    // Önce kaydın var olup olmadığını kontrol et
    const existing = await findById(id);
    if (!existing) return null;

    db.run(
        `UPDATE posts
     SET title = ?, summary = ?, content = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
     WHERE id = ?`,
        [title, summary, content, id]
    );
    persistToDisk();
    return findById(id);
}

/**
 * Post siler
 * @param {number} id
 * @returns {Promise<boolean>} Kayıt bulunup silindiği
 */
async function remove(id) {
    const db = await getDb();
    const existing = await findById(id);
    if (!existing) return false;

    db.run('DELETE FROM posts WHERE id = ?', [id]);
    persistToDisk();
    return true;
}

module.exports = { findAll, findById, create, update, remove };
