// server.js  —  EduPortal Backend
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:5500', 'http://localhost:5500'],
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve uploaded avatars
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/auth',     require('./routes/auth'));
app.use('/api/students', require('./routes/students'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date() }));

// ── MongoDB + Start ───────────────────────────────────────────────────────────
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('✅ MongoDB connected:', process.env.MONGO_URI);

    // Seed demo data if DB is empty
    const Student = require('./models/Student');
    const count = await Student.countDocuments();
    if (count === 0) {
      const demo = [
        { studentId:'STU001', name:'Alice Rahman',   email:'alice@student.edu',   password:'alice123',  age:20, phone:'+880-1711-001001', address:'Dhaka',      course:'Computer Science',       gpa:3.85, grade:'A',  status:'Active'   },
        { studentId:'STU002', name:'Karim Hossain',  email:'karim@student.edu',   password:'karim123',  age:22, phone:'+880-1712-002002', address:'Chittagong', course:'Business Administration',gpa:3.40, grade:'B+', status:'Active'   },
        { studentId:'STU003', name:'Priya Das',      email:'priya@student.edu',   password:'priya123',  age:21, phone:'+880-1713-003003', address:'Sylhet',     course:'Electrical Engineering', gpa:3.70, grade:'A-', status:'Active'   },
        { studentId:'STU004', name:'Rahim Mia',      email:'rahim@student.edu',   password:'rahim123',  age:23, phone:'+880-1714-004004', address:'Rajshahi',   course:'Civil Engineering',      gpa:3.10, grade:'B',  status:'Inactive' },
        { studentId:'STU005', name:'Sara Begum',     email:'sara@student.edu',    password:'sara123',   age:20, phone:'+880-1715-005005', address:'Khulna',     course:'Mathematics',            gpa:3.95, grade:'A+', status:'Active'   },
      ];
      await Student.insertMany(demo);
      console.log('🌱 Demo students seeded');
    }

    app.listen(process.env.PORT, () =>
      console.log(`🚀 Server running on http://localhost:${process.env.PORT}`)
    );
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
