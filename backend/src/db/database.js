'use strict';

const initSqlJs = require('sql.js');
const path = require('path');
const fs = require('fs');

// DB dosyasının tutulacağı dizin (.env'den veya varsayılan)
const DB_PATH = process.env.DB_PATH || './data/blog.db';
const resolvedDbPath = path.resolve(process.cwd(), DB_PATH);
const dbDir = path.dirname(resolvedDbPath);

// data/ dizini yoksa oluştur (Docker bind mount senaryosunda zaten var olur)
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
  console.log(`[DB] Dizin oluşturuldu: ${dbDir}`);
}

/** @type {import('sql.js').Database} */
let db;

/**
 * Değişiklikleri diske yazar (sql.js WASM'da gereklidir)
 */
function persistToDisk() {
  const data = db.export();
  fs.writeFileSync(resolvedDbPath, Buffer.from(data));
}

/**
 * SQLite bağlantısı döner (singleton, async init)
 */
async function getDb() {
  if (db) return db;

  const SQL = await initSqlJs();

  // Mevcut DB dosyası varsa oku, yoksa sıfırdan başla
  if (fs.existsSync(resolvedDbPath)) {
    const fileBuffer = fs.readFileSync(resolvedDbPath);
    db = new SQL.Database(fileBuffer);
    console.log(`[DB] Mevcut veritabanı yüklendi: ${resolvedDbPath}`);
  } else {
    db = new SQL.Database();
    console.log(`[DB] Yeni veritabanı oluşturuldu: ${resolvedDbPath}`);
  }

  return db;
}

/**
 * Tabloyu oluşturur ve eğer tablo boşsa seed data ekler.
 * Uygulama başlangıcında bir kez çağrılır.
 */
async function initializeDatabase() {
  const database = await getDb();

  // Tablo yoksa oluştur
  database.run(`
    CREATE TABLE IF NOT EXISTS posts (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      title       TEXT    NOT NULL,
      summary     TEXT    NOT NULL,
      content     TEXT    NOT NULL,
      created_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
      updated_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
    );
  `);
  console.log('[DB] posts tablosu hazır.');

  // Tablo zaten doluysa seed atla
  const countResult = database.exec('SELECT COUNT(*) AS cnt FROM posts');
  const count = countResult[0]?.values[0][0] ?? 0;

  if (count > 0) {
    console.log(`[DB] Tabloda zaten ${count} kayıt var, seed atlandı.`);
    persistToDisk();
    return;
  }

  // Seed data — 3 örnek blog yazısı
  const seedPosts = [
    {
      title: "Node.js ile REST API Geliştirme",
      summary: "Express ve SQLite kullanarak sıfırdan bir REST API nasıl kurulur? Bu yazıda adım adım öğreniyoruz.",
      content: `Node.js, sunucu tarafı JavaScript geliştirme için güçlü bir platformdur. Bu yazıda Express framework'ü ve SQLite veritabanını kullanarak temel bir REST API oluşturacağız.\n\nÖncelikle projemizi başlatıyoruz:\n\`\`\`bash\nnpm init -y\nnpm install express sql.js cors dotenv\n\`\`\`\n\nExpress ile route tanımlamak son derece kolaydır. CRUD operasyonları için GET, POST, PUT ve DELETE metodlarını kullanırız. SQLite ise sunucu tabanlı bir veritabanına gerek duymadan dosya bazlı veri saklamamızı sağlar.`
    },
    {
      title: "React ile Modern Frontend Geliştirme",
      summary: "Vite tabanlı React projesinde component mimarisi, hook'lar ve state yönetimi üzerine kapsamlı bir rehber.",
      content: `React, Facebook tarafından geliştirilen ve günümüzde en popüler frontend kütüphanelerinden biri haline gelen bir JavaScript kütüphanesidir.\n\nVite ile yeni bir React projesi oluşturmak artık çok daha hızlı:\n\`\`\`bash\nnpm create vite@latest my-app -- --template react\n\`\`\`\n\nFonksiyonel bileşenler ve React Hook'ları (useState, useEffect, useCallback) modern React geliştirmenin bel kemiğini oluşturmaktadır.`
    },
    {
      title: "Docker ile Uygulama Konteynerizasyonu",
      summary: "Multi-stage build, volume yönetimi ve docker-compose ile React + Node.js uygulamasını container'a almak.",
      content: `Docker, uygulamalarınızı izole, taşınabilir konteynerler içinde çalıştırmanızı sağlayan güçlü bir platformdur. "Bende çalışıyor" sorununu ortadan kaldırır.\n\nMulti-stage build yaklaşımı ile final imajınızın boyutunu minimize edebilirsiniz:\n\`\`\`dockerfile\nFROM node:20-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\n\nFROM node:20-alpine\nWORKDIR /app\nCOPY --from=builder /app/node_modules ./node_modules\nCOPY . .\nEXPOSE 3001\nCMD ["node", "src/app.js"]\n\`\`\`\n\nDocker ortamında build araçları (gcc, python) mevcut olduğundan native SQLite paketleri sorunsuz derlenir.`
    }
  ];

  for (const post of seedPosts) {
    database.run(
      `INSERT INTO posts (title, summary, content) VALUES (?, ?, ?)`,
      [post.title, post.summary, post.content]
    );
  }

  persistToDisk();
  console.log('[DB] 3 örnek blog yazısı (seed data) eklendi.');
}

module.exports = { getDb, initializeDatabase, persistToDisk };
