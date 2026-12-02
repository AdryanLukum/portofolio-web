const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Koneksi ke container database lewat jaringan internal Docker
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'rootpassword',
  database: process.env.DB_NAME || 'portofolio_db',
  port: 3306,
  allowPublicKeyRetrieval: true
});

app.get('/', (req, res) => {
  res.json({ status: 'OK', message: 'Container API Portofolio aktif!' });
});

app.get('/api/karya', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM karya');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log('Server API berjalan di port 5000');
});

