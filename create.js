// crud/create.js -- CREATE operations (the "C" in CRUD)
const Student = require("../models/Student");

// Way 1: build a document in memory, then save it.
async function createWithSave() {
  const newStudent = new Student({
    name: "Alice Rahman",
    email: "alice@example.com",
    marks: 85,
    enrolledCourses: ["SWE301", "SWE302"]
  });
  return await newStudent.save();
}

// Way 2: Student.create() performs new + save in one step.
async function createWithCreate() {
  return await Student.create({
    name: "Rahim Uddin",
    email: "rahim@example.com",
    marks: 72
  });
}

// Way 3: insert several documents with one call.
async function createMany() {
  return await Student.insertMany([
    { name: "Karim Hasan", email: "karim@example.com", marks: 91 },
    { name: "Tania Akter", email: "tania@example.com", marks: 45 }
  ]);
}

// Way 4: deliberately omit required marks to demonstrate validation.
async function createInvalid() {
  try {
    await Student.create({ name: "No Marks", email: "x@example.com" });
    return { failed: false };
  } catch (err) {
    return { failed: true, message: err.message };
  }
}

// Practice task 5: duplicate email should violate unique:true.
async function createDuplicateEmail() {
  try {
    await Student.create({
      name: "Duplicate Alice",
      email: "alice@example.com",
      marks: 80
    });
    return { failed: false };
  } catch (err) {
    return { failed: true, message: err.message };
  }
}

// Practice task 5: marks below zero should violate min:0.
async function createInvalidMarks() {
  try {
    await Student.create({
      name: "Negative Marks",
      email: "negative@example.com",
      marks: -5
    });
    return { failed: false };
  } catch (err) {
    return { failed: true, message: err.message };
  }
}

module.exports = {
  createWithSave,
  createWithCreate,
  createMany,
  createInvalid,
  createDuplicateEmail,
  createInvalidMarks
};
