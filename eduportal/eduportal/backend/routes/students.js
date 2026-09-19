// routes/students.js  —  Admin CRUD + Student self-profile update
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const { protect, protectStudent } = require('../middleware/auth');

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

// ─── STUDENT SELF-AUTH ──────────────────────────────────────────────────────

// POST /api/students/login  — student logs in
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: 'Email and password required' });

    const student = await Student.findOne({ email }).select('+password');
    if (!student || !(await student.comparePassword(password)))
      return res.status(401).json({ message: 'Invalid credentials' });

    const token = signToken(student._id);
    res.json({ message: 'Login successful', token, student });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/students/me  — student gets own profile
router.get('/me', protectStudent, async (req, res) => {
  res.json(req.student);
});

// PATCH /api/students/me  — student updates own profile
router.patch('/me', protectStudent, async (req, res) => {
  try {
    const allowed = ['name', 'phone', 'address', 'bio', 'socialLinks', 'avatar'];
    const updates = {};
    allowed.forEach(field => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });
    updates.lastProfileUpdate = new Date();

    // Handle password change
    if (req.body.newPassword) {
      if (!req.body.currentPassword)
        return res.status(400).json({ message: 'Current password required' });
      const studentWithPw = await Student.findById(req.student._id).select('+password');
      if (!(await studentWithPw.comparePassword(req.body.currentPassword)))
        return res.status(400).json({ message: 'Current password is incorrect' });
      studentWithPw.password = req.body.newPassword;
      await studentWithPw.save();
    }

    const updated = await Student.findByIdAndUpdate(
      req.student._id,
      { $set: updates },
      { new: true, runValidators: true }
    );
    res.json({ message: 'Profile updated successfully', student: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── ADMIN CRUD ──────────────────────────────────────────────────────────────

// GET /api/students  — get all students (admin)
router.get('/', protect, async (req, res) => {
  try {
    const { search, status, course, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status && status !== 'all') query.status = status;
    if (course) query.course = course;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { studentId: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { course: { $regex: search, $options: 'i' } },
      ];
    }
    const total = await Student.countDocuments(query);
    const students = await Student.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ students, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/students/stats  — dashboard stats (admin)
router.get('/stats', protect, async (req, res) => {
  try {
    const total = await Student.countDocuments();
    const active = await Student.countDocuments({ status: 'Active' });
    const graduated = await Student.countDocuments({ status: 'Graduated' });
    const gpaResult = await Student.aggregate([
      { $group: { _id: null, avgGpa: { $avg: '$gpa' } } }
    ]);
    const avgGpa = gpaResult.length ? gpaResult[0].avgGpa.toFixed(2) : '0.00';
    const courses = await Student.distinct('course');

    res.json({ total, active, graduated, avgGpa, courseCount: courses.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/students/:id  — get one student (admin)
router.get('/:id', protect, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/students  — create student (admin)
router.post('/', protect, async (req, res) => {
  try {
    const { studentId, name, email, password, age, phone, address, course, gpa, grade, status } = req.body;
    if (!studentId || !name || !email || !password || !course)
      return res.status(400).json({ message: 'studentId, name, email, password, course are required' });

    const exists = await Student.findOne({ $or: [{ email }, { studentId }] });
    if (exists) return res.status(400).json({ message: 'Email or Student ID already exists' });

    const student = await Student.create({ studentId, name, email, password, age, phone, address, course, gpa, grade, status });
    res.status(201).json({ message: 'Student created', student });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/students/:id  — full update (admin)
router.put('/:id', protect, async (req, res) => {
  try {
    const { name, email, age, phone, address, course, gpa, grade, status } = req.body;
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: { name, email, age, phone, address, course, gpa, grade, status } },
      { new: true, runValidators: true }
    );
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student updated', student });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/students/:id  — delete (admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
