# 🎓 EduPortal — Student Management System

A full-stack student management system with **Node.js + Express + MongoDB** backend and a modern HTML/CSS/JS frontend.

---

## 📁 Project Structure

```
eduportal/
├── backend/
│   ├── models/
│   │   ├── User.js          ← Admin user schema (bcrypt hashed passwords)
│   │   └── Student.js       ← Student schema with all fields
│   ├── middleware/
│   │   └── auth.js          ← JWT verification for admin & student
│   ├── routes/
│   │   ├── auth.js          ← POST /api/auth/register, /api/auth/login
│   │   └── students.js      ← Full CRUD + student self-update (/me)
│   ├── server.js            ← Express app entry point
│   ├── seed.js              ← Database seeder (run once)
│   ├── .env                 ← Environment variables
│   └── package.json
│
└── frontend/
    ├── api.js               ← Shared fetch helper + auth utilities
    ├── login.html           ← Admin & Student login (toggle)
    ├── signup.html          ← Admin registration
    ├── home.html            ← Admin dashboard (full student CRUD)
    └── student-profile.html ← Student self-service profile update
```

---

## ⚡ Quick Setup (5 minutes)

### Prerequisites
- **Node.js** v16+ → https://nodejs.org
- **MongoDB** (local) → https://www.mongodb.com/try/download/community
  - OR use **MongoDB Atlas** (free cloud) → https://cloud.mongodb.com

---

### Step 1 — Install dependencies

```bash
cd eduportal/backend
npm install
```

---

### Step 2 — Configure environment

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/eduportal
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRES_IN=7d
```

**Using MongoDB Atlas?** Replace MONGO_URI with your connection string:
```env
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/eduportal
```

---

### Step 3 — Seed the database

```bash
cd eduportal/backend
node seed.js
```

Output:
```
✅ Connected to MongoDB
🌱 Seeded 8 students
👤 Seeded admin user

📋 Admin Login:
   Email   : admin@school.edu
   Password: admin123

📋 Sample Student Logins:
   STU001  alice@student.edu  /  alice123
   STU002  karim@student.edu  /  karim123
   STU003  priya@student.edu  /  priya123
```

---

### Step 4 — Start the backend

```bash
cd eduportal/backend
npm start
# or for auto-reload:
npm run dev
```

Server starts at: `http://localhost:5000`

---

### Step 5 — Open the frontend

Open `frontend/login.html` in your browser.

> **Tip:** Use VS Code's **Live Server** extension for best results (right-click → Open with Live Server).
> This avoids CORS issues when fetching from `localhost:5000`.

---

## 🔐 How Authentication Works

| Role    | Login Page         | Redirects To           |
|---------|--------------------|------------------------|
| Admin   | login.html (Admin tab)   | home.html              |
| Student | login.html (Student tab) | student-profile.html   |

Both use **JWT tokens** stored in `localStorage`. Tokens expire after 7 days.

---

## 🌐 API Reference

### Auth Endpoints
| Method | Route                  | Description          | Auth     |
|--------|------------------------|----------------------|----------|
| POST   | /api/auth/register     | Register admin       | None     |
| POST   | /api/auth/login        | Admin login          | None     |

### Student Endpoints
| Method | Route                  | Description                       | Auth          |
|--------|------------------------|-----------------------------------|---------------|
| POST   | /api/students/login    | Student login                     | None          |
| GET    | /api/students/me       | Student gets own profile          | Student JWT   |
| PATCH  | /api/students/me       | Student updates own profile       | Student JWT   |
| GET    | /api/students/stats    | Dashboard stats                   | Admin JWT     |
| GET    | /api/students          | List all students (search/filter) | Admin JWT     |
| GET    | /api/students/:id      | Get single student                | Admin JWT     |
| POST   | /api/students          | Create student                    | Admin JWT     |
| PUT    | /api/students/:id      | Update student (full)             | Admin JWT     |
| DELETE | /api/students/:id      | Delete student                    | Admin JWT     |

---

## 🧑‍💻 What Students Can Update (Self-Service)

Students log in at `login.html` → Student tab, and can update:

| Field            | Editable? |
|------------------|-----------|
| Name             | ✅ Yes    |
| Phone            | ✅ Yes    |
| Address          | ✅ Yes    |
| Bio              | ✅ Yes    |
| LinkedIn URL     | ✅ Yes    |
| GitHub URL       | ✅ Yes    |
| Password         | ✅ Yes    |
| Email            | ❌ No (admin only) |
| Course / GPA     | ❌ No (admin only) |
| Grade / Status   | ❌ No (admin only) |

---

## 🗄️ MongoDB Collections

### `users` (Admins)
```json
{
  "firstName": "Admin",
  "lastName": "User",
  "email": "admin@school.edu",
  "password": "<bcrypt hash>",
  "role": "Administrator",
  "createdAt": "...",
  "updatedAt": "..."
}
```

### `students`
```json
{
  "studentId": "STU001",
  "name": "Alice Rahman",
  "email": "alice@student.edu",
  "password": "<bcrypt hash>",
  "age": 20,
  "phone": "+880-1711-001001",
  "address": "Dhaka",
  "course": "Computer Science",
  "gpa": 3.85,
  "grade": "A",
  "status": "Active",
  "bio": "Passionate about AI and web development.",
  "socialLinks": {
    "linkedin": "https://linkedin.com/in/alice",
    "github": "https://github.com/alice"
  },
  "enrolledDate": "2024-01-15T00:00:00.000Z",
  "lastProfileUpdate": "2024-06-01T10:30:00.000Z"
}
```

---

## 🛠️ Tech Stack

| Layer     | Technology               |
|-----------|--------------------------|
| Backend   | Node.js + Express.js     |
| Database  | MongoDB + Mongoose ODM   |
| Auth      | JWT + bcryptjs           |
| Frontend  | Vanilla HTML / CSS / JS  |
| Fonts     | Google Fonts (DM Sans, Playfair Display) |

---

## 🐛 Troubleshooting

**CORS error in browser?**
→ Make sure you open frontend via Live Server (port 5500), not `file://`
→ Or add your origin to the CORS list in `server.js`

**MongoDB connection refused?**
→ Make sure MongoDB is running: `mongod` or check MongoDB Compass
→ Or use Atlas connection string in `.env`

**"Invalid token" after seed?**
→ Log out and log back in (old tokens become invalid after re-seeding)

**Port 5000 already in use?**
→ Change `PORT=5001` in `.env` and update `API` in `frontend/api.js`

---

## 🚀 Production Tips

1. Change `JWT_SECRET` to a long random string
2. Add `helmet` and `express-rate-limit` npm packages for security
3. Use environment variables (never commit `.env`)
4. Deploy backend to **Railway**, **Render**, or **Heroku**
5. Use **MongoDB Atlas** for cloud database
6. Deploy frontend to **Netlify** or **Vercel** (update API URL in `api.js`)
