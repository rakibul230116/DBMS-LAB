// models/Student.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const studentSchema = new mongoose.Schema({
  studentId: { type: String, required: true, unique: true, trim: true },
  name:      { type: String, required: true, trim: true },
  email:     { type: String, required: true, unique: true, lowercase: true, trim: true },
  password:  { type: String, required: true, minlength: 6 },
  age:       { type: Number, min: 15, max: 60 },
  phone:     { type: String, trim: true },
  address:   { type: String, trim: true },
  course:    { type: String, required: true },
  gpa:       { type: Number, min: 0, max: 4, default: 0 },
  grade:     { type: String, enum: ['A+','A','A-','B+','B','B-','C+','C','C-','D','F','N/A'], default: 'N/A' },
  status:    { type: String, enum: ['Active','Inactive','Graduated','Suspended'], default: 'Active' },
  enrolledDate: { type: Date, default: Date.now },
  avatar:    { type: String, default: '' },
  bio:       { type: String, default: '', maxlength: 500 },
  socialLinks: {
    linkedin: { type: String, default: '' },
    github:   { type: String, default: '' },
  },
  lastProfileUpdate: { type: Date },
}, { timestamps: true });

// Hash password before saving
studentSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

studentSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

studentSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('Student', studentSchema);
