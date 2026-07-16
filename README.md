# 📊 GitHub Profile Analyzer API

A robust backend REST service built using **Node.js**, **Express.js**, and **MySQL**. This application fetches live public profile data from the GitHub API, processes valuable user metrics, and stores them in a cloud-hosted database for intelligent tracking and analysis.

---

## 🏗️ System Architecture & Data Flow

```
  [ Client / Postman ]
          │
          │  (1) HTTP Request (POST/GET)
          ▼
  [ Express.js API Server ] ────(2) If User Missing in Cache────► [ GitHub Public API ]
          │                                                               │
          │  (4) Sends Client JSON Response                               │ (3) Fetches Fresh Data
          ▼                                                               │
  [ MySQL Database Cache ] ◄──────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack & Dependencies

| Component | Technology |
|-----------|-----------|
| 🖥️ Runtime Environment | Node.js |
| 📝 Language | JavaScript (ES6+) |
| ⚡ Framework | Express.js |
| 🗄️ Database | MySQL (Cloud-hosted) |
| 📡 HTTP Client | Axios |
| 🔐 Environment Management | Dotenv |

---

## 🚀 Quick Start Guide

### Step 1️⃣ : Clone the Repository

```bash
git clone https://github.com/TraptiSingh7300/github-profile-analyzer.git
cd github-profile-analyzer
```

### Step 2️⃣ : Install Dependencies

```bash
npm install
```

### Step 3️⃣ : Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
DB_HOST=your_db_host
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name
GITHUB_TOKEN=your_github_token
```

> ⚠️ **Important:** Never commit `.env` to version control. Add it to `.gitignore`.

### Step 4️⃣ : Setup Database

Create the `tracked_profiles` table in your MySQL database with fields for username, display name, avatar URL, repositories count, followers, following, bio, and timestamp.

### Step 5️⃣ : Launch the Server

```bash
npm start
```

✅ Server will run on the configured PORT.

---

## 🔌 API Endpoints

### 1️⃣ Analyze and Store Profile

**Route:** `POST /api/analyze/:username`

Fetches GitHub profile data and stores it in the database.

**Example:**
```
POST /api/analyze/octocat
```

---

### 2️⃣ Retrieve All Profiles

**Route:** `GET /api/profiles`

Returns all tracked profiles sorted by recent updates.

---

### 3️⃣ Retrieve Single Profile

**Route:** `GET /api/profiles/:username`

Returns detailed profile data for a specific user.

---

## ✨ Key Features

- ⚡ **Smart Upserts**: Prevents duplicate database entries
- 🛡️ **Error Handling**: Graceful handling of API and database errors
- 🔄 **Connection Pooling**: Efficient database connection management
- 🌐 **Cloud-Ready**: Integrates with cloud-hosted MySQL databases
- 📊 **Real-time Data**: Live GitHub API integration
- 🔐 **Secure**: Environment-based credential management

---

## 📦 Project Structure

```
github-profile-analyzer/
├── server.js              # Main application entry
├── .env                   # Environment variables (not committed)
├── .gitignore            # Git ignore rules
├── package.json          # Dependencies
└── README.md             # Documentation
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| ❌ Database connection fails | Verify `.env` credentials |
| ⚠️ API rate limits | Use authenticated GitHub token |
| 🔌 Port already in use | Change PORT in `.env` |

---

## 📝 License

This project is open source under the **MIT License**.

---

## 🤝 Contributing

Contributions are welcome! Feel free to submit a Pull Request.

---

**Happy Analyzing! 🎉**
