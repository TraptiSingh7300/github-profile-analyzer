Markdown
# 📊 GitHub Profile Analyzer API

A robust backend REST service built using **Node.js**, **Express.js**, and **MySQL**. This application fetches live public profile data from the GitHub API, processes valuable user metrics, and stores or refreshes insights dynamically inside a cloud-hosted relational database cache.

---

## 🏗️ System Architecture & Data Flow

```text
  [ Client / Postman ]
          │
          │  (1) HTTP Request (POST/GET)
          ▼
  [ Express.js API Server ] ────(2) If User Missing in Cache────► [ GitHub Public API ]
          │                                                               │
          │  (4) Sends Client JSON Response                               │ (3) Fetches Fresh Data
          ▼                                                               │
  [ MySQL Database Cache ] ◄──────────────────────────────────────────────┘
🛠️ Tech Stack & Dependencies
Runtime Environment: Node.js

Language: JavaScript (ES6+)

Framework: Express.js

Database: MySQL (Cloud-hosted via Aiven)

HTTP Client: Axios (Third-party API tracking)

Environment Management: Dotenv

🚀 Cloud Installation & Local Setup
Follow these simple steps to get the service running smoothly on your local machine connected to your cloud production database:

1. Clone and Navigate to the Project
Bash
git clone [https://github.com/YOUR_GITHUB_USERNAME/github-profile-analyzer.git](https://github.com/YOUR_GITHUB_USERNAME/github-profile-analyzer.git)
cd github-profile-analyzer
2. Install Project Dependencies
Bash
npm install
3. Setup Your MySQL Database
Connect your database management client (like MySQL Workbench) to your Aiven MySQL instance and run the following script to create the table structure within the defaultdb schema:

SQL
USE defaultdb;

CREATE TABLE IF NOT EXISTS tracked_profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    display_name VARCHAR(150),
    avatar_url VARCHAR(255),
    public_repos INT DEFAULT 0,
    followers_count INT DEFAULT 0,
    following_count INT DEFAULT 0,
    bio TEXT,
    analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
4. Configure Environment Variables
Create a file named .env in the root directory of your project and populate it with your cloud database production credentials:

Code snippet
PORT=5000
DB_HOST=mysql-7370d99-traptisingh7300-f9a8.l.aivencloud.com
DB_USER=avnadmin
DB_PASSWORD=YOUR_AIVEN_PASSWORD
DB_NAME=defaultdb
(Make sure to replace YOUR_AIVEN_PASSWORD with your actual revealed Aiven password without quotes. Note that the application server.js architecture has been explicitly updated with ssl: { rejectUnauthorized: false } and port 21540 to enable secure SSL handshakes over the internet).

5. Launch the Server
Bash
npm start
Upon successful execution, you will see a message in your terminal indicating:

Backend server actively running on port 5000

🔌 API Endpoints Documentation
1. Analyze and Store GitHub Profile
Route: POST /api/analyze/:username

Description: Hits the live public GitHub API to collect target user metrics. If the user doesn't exist in our database, a new record is safely written. If they already exist, an ON DUPLICATE KEY UPDATE script seamlessly refreshes their metrics with the newest data.

Example Request: POST http://localhost:5000/api/analyze/octocat

Success Response (200 OK):

JSON
{
  "success": true,
  "message": "Profile data for 'octocat' successfully fetched and stored!",
  "data": {
    "username": "octocat",
    "name": "The Octocat",
    "public_repos": 8,
    "followers": 15000
  }
}
2. Retrieve All Analyzed Profiles
Route: GET /api/profiles

Description: Queries the MySQL database and yields a summary list of all tracked user profiles sorted by the most recently updated.

Example Request: GET http://localhost:5000/api/profiles

3. Retrieve Detailed Single Profile
Route: GET /api/profiles/:username

Description: Pulls the full, comprehensive cache dataset of a single user profile directly from our database.

Example Request: GET http://localhost:5000/api/profiles/octocat

✨ Key Enhancements & Highlights
Smart Upserts: Implements ON DUPLICATE KEY UPDATE logic to completely eliminate duplicate entries and database bloat when checking a user multiple times.

Graceful Error Boundaries: Includes granular error handlers that trap 404 responses from GitHub (non-existent users) as well as database connection errors.

Production-Ready Connection Pooling: Uses an asynchronous promise-based database connection pool via mysql2/promise to manage application scale and efficiently recycle active connections over secure network layers.