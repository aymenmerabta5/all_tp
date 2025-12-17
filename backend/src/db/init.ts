import db from './db';

export function init() {
    db.run(`DROP TABLE IF EXISTS users`);
    
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        INSERT INTO users (email, password) VALUES ('aymenmerabta12@gmail.com', '$2b$10$9pPXsbhJzGYsxb8nMxoDfu8sd7s8u0r.bQWOGr/JqxynUP8Kp6EEe')
    `);
    
    console.log("✅ Init successful");
}

init();