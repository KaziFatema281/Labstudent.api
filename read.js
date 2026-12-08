// crud/read.js -- READ operations (the "R" in CRUD)
const Student = require("../models/Student");

// Find all documents.
async function readAll() {
  return await Student.find();
}

// Find students with marks >= 50.
async function readPassed() {
  return await Student.find({ marks: { $gte: 50 } });
}

// Find one document by MongoDB _id.
async function readById(id) {
  return await Student.findById(id);
}

// Find one document by email.
async function readByEmail(email) {
  return await Student.findOne({ email: email });
}

// Sort by marks descending, limit to five, and select name + marks.
async function readTopStudents() {
  return await Student.find()
    .sort({ marks: -1 })
    .limit(5)
    .select("name marks");
}

// Practice task 1: students with marks below 50.
async function readFailed() {
  return await Student.find({ marks: { $lt: 50 } });
}

// Practice task 2: find students enrolled in a particular course.
async function readByCourse(course) {
  return await Student.find({ enrolledCourses: course });
}

module.exports = {
  readAll,
  readPassed,
  readById,
  readByEmail,
  readTopStudents,
  readFailed,
  readByCourse
};
