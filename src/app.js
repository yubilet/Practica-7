const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const PORT = process.env.PORT || 3000;

const dbConfig = {
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'rootpassword',
  database: process.env.DB_NAME || 'holadb',
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
};

let pool;

async function initializeDb() {
  try {
    pool = mysql.createPool(dbConfig);
    // Simple query to verify connection
    const [rows] = await pool.query('SELECT 1 + 1 AS solution');
    console.log('MySQL connected, test query result:', rows[0]);
  } catch (err) {
    console.error('Error connecting to MySQL:', err.message);
    // retry after delay
    await new Promise(res => setTimeout(res, 3000));
    return initializeDb();
  }
}

app.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT mensaje FROM saludos LIMIT 1');
    if (rows.length) {
      res.send(`<h1>${rows[0].mensaje}</h1>`);
    } else {
      res.send('<h1>Hola Mundo — (no hay mensaje en DB)</h1>');
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('<h1>Error al leer DB</h1>');
  }
});

app.listen(PORT, async () => {
  console.log(`App escuchando en http://0.0.0.0:${PORT}`);
  await initializeDb();
});

