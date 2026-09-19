// seed.js  —  Run once: node seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Student = require('./models/Student');
const User = require('./models/User');

const students = [
  { studentId:'STU001', name:'Alice Rahman',   email:'alice@student.edu',   password:'alice123',  age:20, phone:'+880-1711-001001', address:'Dhaka',      course:'Computer Science',        gpa:3.85, grade:'A',  status:'Active',    bio:'Passionate about AI and web development.' },
  { studentId:'STU002', name:'Karim Hossain',  email:'karim@student.edu',   password:'karim123',  age:22, phone:'+880-1712-002002', address:'Chittagong', course:'Business Administration',  gpa:3.40, grade:'B+', status:'Active',    bio:'Future entrepreneur and business leader.' },
  { studentId:'STU003', name:'Priya Das',      email:'priya@student.edu',   password:'priya123',  age:21, phone:'+880-1713-003003', address:'Sylhet',     course:'Electrical Engineering',  gpa:3.70, grade:'A-', status:'Active',    bio:'Interested in power systems and IoT.' },
  { studentId:'STU004', name:'Rahim Mia',      email:'rahim@student.edu',   password:'rahim123',  age:23, phone:'+880-1714-004004', address:'Rajshahi',   course:'Civil Engineering',       gpa:3.10, grade:'B',  status:'Inactive',  bio:'Working on sustainable construction methods.' },
  { studentId:'STU005', name:'Sara Begum',     email:'sara@student.edu',    password:'sara123',   age:20, phone:'+880-1715-005005', address:'Khulna',     course:'Mathematics',             gpa:3.95, grade:'A+', status:'Active',    bio:'Top of the class. Loves number theory.' },
  { studentId:'STU006', name:'Tanvir Ahmed',   email:'tanvir@student.edu',  password:'tanvir123', age:21, phone:'+880-1716-006006', address:'Barishal',   course:'Computer Science',        gpa:3.55, grade:'A-', status:'Active',    bio:'Full-stack developer in the making.' },
  { studentId:'STU007', name:'Nadia Islam',    email:'nadia@student.edu',   password:'nadia123',  age:22, phone:'+880-1717-007007', address:'Comilla',    course:'English Literature',      gpa:3.65, grade:'A-', status:'Active',    bio:'Aspiring novelist and poet.' },
  { studentId:'STU008', name:'Sujon Mondal',   email:'sujon@student.edu',   password:'sujon123',  age:24, phone:'+880-1718-008008', address:'Jessore',    course:'Accounting',              gpa:2.90, grade:'B-', status:'Graduated', bio:'CPA candidate, now working at KPMG.' },
];

const adminUser = {
  firstName: 'Admin',
  lastName:  'User',
  email:     'admin@school.edu',
  password:  'admin123',
  role:      'Administrator',
};

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB:', process.env.MONGO_URI);

    // Clear existing
    await Student.deleteMany({});
    await User.deleteMany({});
    console.log('🧹 Cleared existing data');

    // Insert students
    for (const s of students) {
      const student = new Student(s);
      await student.save(); // triggers pre-save hook (password hashing)
    }
    console.log(`🌱 Seeded ${students.length} students`);

    // Insert admin
    const admin = new User(adminUser);
    await admin.save();
    console.log('👤 Seeded admin user');

    console.log('\n═══════════════════════════════════════');
    console.log('✅  SEED COMPLETE');
    console.log('═══════════════════════════════════════');
    console.log('\n📋 Admin Login:');
    console.log('   Email   : admin@school.edu');
    console.log('   Password: admin123');
    console.log('\n📋 Sample Student Logins:');
    students.slice(0,3).forEach(s => {
      console.log(`   ${s.studentId}  ${s.email}  /  ${s.password}`);
    });
    console.log('\n   (All students: password = name + "123", e.g. alice123)');
    console.log('═══════════════════════════════════════\n');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
