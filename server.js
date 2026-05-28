const express = require('express');
const mysql = require('mysql2/promise');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(express.json()); // Allows your server to read incoming JSON data

// Set up a connection pool to talk to MySQL
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10
});

// --- API 1: Fetch from GitHub & Store/Update Insights ---
app.post('/api/analyze/:username', async (req, res) => {
    const { username } = req.params;

    try {
        // Fetch data from GitHub public API
        const githubResponse = await axios.get(`https://api.github.com/users/${username}`, {
            headers: { 'User-Agent': 'Nodejs-Intern-Assignment' }
        });

        // Pull out the specific insights we want to keep
        const { login, name, avatar_url, public_repos, followers, following, bio } = githubResponse.data;

        // SQL statement to save data, or update it if the user already exists
        const sqlQuery = `
            INSERT INTO tracked_profiles (username, display_name, avatar_url, public_repos, followers_count, following_count, bio)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE 
                display_name = VALUES(display_name),
                avatar_url = VALUES(avatar_url),
                public_repos = VALUES(public_repos),
                followers_count = VALUES(followers_count),
                following_count = VALUES(following_count),
                bio = VALUES(bio);
        `;

        await db.execute(sqlQuery, [login, name, avatar_url, public_repos, followers, following, bio]);

        return res.status(200).json({
            success: true,
            message: `Profile data for '${login}' successfully fetched and stored!`,
            data: { username: login, name, public_repos, followers }
        });

    } catch (error) {
        if (error.response && error.response.status === 404) {
            return res.status(404).json({ success: false, message: "This GitHub username does not exist." });
        }
        return res.status(500).json({ success: false, error: error.message });
    }
});

// --- API 2: Get All Analyzed Profiles List ---
app.get('/api/profiles', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT id, username, display_name, public_repos, followers_count FROM tracked_profiles ORDER BY analyzed_at DESC');
        return res.status(200).json({ success: true, total: rows.length, data: rows });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
});

// --- API 3: Get Details of a Single Profile from DB ---
app.get('/api/profiles/:username', async (req, res) => {
    const { username } = req.params;
    try {
        const [rows] = await db.execute('SELECT * FROM tracked_profiles WHERE username = ?', [username]);
        
        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: "Profile not found in database. Analyze it first using POST." });
        }
        
        return res.status(200).json({ success: true, data: rows[0] });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
});

// Launch Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend server actively running on port ${PORT}`));