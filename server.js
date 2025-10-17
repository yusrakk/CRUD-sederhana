const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// PostgreSQL Connection Pool
const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'mahasiswa_db',
    password: process.env.DB_PASSWORD || 'your_password',
    port: process.env.DB_PORT || 5432,
});

// Test database connection
pool.connect((err, client, release) => {
    if (err) {
        console.error('Error connecting to database:', err.stack);
    } else {
        console.log('Database connected successfully');
        release();
    }
});

// Create table if not exists
const createTableQuery = `
    CREATE TABLE IF NOT EXISTS mahasiswa (
        id SERIAL PRIMARY KEY,
        nama VARCHAR(100) NOT NULL,
        nim VARCHAR(20) UNIQUE NOT NULL,
        jurusan VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
`;

pool.query(createTableQuery)
    .then(() => console.log('Table created or already exists'))
    .catch(err => console.error('Error creating table:', err));

// Routes

// GET all mahasiswa
app.get('/api/mahasiswa', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM mahasiswa ORDER BY id ASC');
        res.json({
            success: true,
            data: result.rows
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: 'Error fetching data',
            error: err.message
        });
    }
});

// GET single mahasiswa by ID
app.get('/api/mahasiswa/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM mahasiswa WHERE id = $1', [id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Data not found'
            });
        }
        
        res.json({
            success: true,
            data: result.rows[0]
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: 'Error fetching data',
            error: err.message
        });
    }
});

// POST create new mahasiswa
app.post('/api/mahasiswa', async (req, res) => {
    try {
        const { nama, nim, jurusan, email } = req.body;
        
        // Validation
        if (!nama || !nim || !jurusan || !email) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }
        
        const result = await pool.query(
            'INSERT INTO mahasiswa (nama, nim, jurusan, email) VALUES ($1, $2, $3, $4) RETURNING *',
            [nama, nim, jurusan, email]
        );
        
        res.status(201).json({
            success: true,
            message: 'Data successfully created',
            data: result.rows[0]
        });
    } catch (err) {
        console.error(err);
        
        if (err.code === '23505') { // Unique violation
            return res.status(400).json({
                success: false,
                message: 'NIM already exists'
            });
        }
        
        res.status(500).json({
            success: false,
            message: 'Error creating data',
            error: err.message
        });
    }
});

// PUT update mahasiswa
app.put('/api/mahasiswa/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nama, nim, jurusan, email } = req.body;
        
        // Validation
        if (!nama || !nim || !jurusan || !email) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }
        
        const result = await pool.query(
            'UPDATE mahasiswa SET nama = $1, nim = $2, jurusan = $3, email = $4 WHERE id = $5 RETURNING *',
            [nama, nim, jurusan, email, id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Data not found'
            });
        }
        
        res.json({
            success: true,
            message: 'Data successfully updated',
            data: result.rows[0]
        });
    } catch (err) {
        console.error(err);
        
        if (err.code === '23505') { // Unique violation
            return res.status(400).json({
                success: false,
                message: 'NIM already exists'
            });
        }
        
        res.status(500).json({
            success: false,
            message: 'Error updating data',
            error: err.message
        });
    }
});

// DELETE mahasiswa
app.delete('/api/mahasiswa/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const result = await pool.query('DELETE FROM mahasiswa WHERE id = $1 RETURNING *', [id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Data not found'
            });
        }
        
        res.json({
            success: true,
            message: 'Data successfully deleted',
            data: result.rows[0]
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: 'Error deleting data',
            error: err.message
        });
    }
});

// Search mahasiswa
app.get('/api/mahasiswa/search/:query', async (req, res) => {
    try {
        const { query } = req.params;
        const searchPattern = `%${query}%`;
        
        const result = await pool.query(
            `SELECT * FROM mahasiswa 
             WHERE nama ILIKE $1 OR nim ILIKE $1 OR jurusan ILIKE $1 OR email ILIKE $1 
             ORDER BY id ASC`,
            [searchPattern]
        );
        
        res.json({
            success: true,
            data: result.rows
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: 'Error searching data',
            error: err.message
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
