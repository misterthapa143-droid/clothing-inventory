const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./db/database.sqlite', (err) => {
    if (err) {
        console.error(err.message);
    }
    console.log('Connected to SQLite database.');
});

// Create table + insert sample data
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        category TEXT,
        price REAL,
        stock INTEGER
    )`);

    const stmt = db.prepare("INSERT INTO products (name, category, price, stock) VALUES (?, ?, ?, ?)");

    for (let i = 1; i <= 20; i++) {
        stmt.run(`Clothing Item ${i}`, "General", 10 + i, 50 + i);
    }

    stmt.finalize();
});

module.exports = db;