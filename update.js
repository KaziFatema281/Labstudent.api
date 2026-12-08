// crud/update.js -- UPDATE operations (the "U" in CRUD)
const Student = require("../models/Student");

// Without { new: true }, Mongoose returns the OLD document.
async function updateWithoutNew(id) {
  return await Student.findByIdAndUpdate(id, { marks: 88 });
}

// With { new: true }, return the UPDATED document and validate changes.
async function updateWithNew(id) {
  return await Student.findByIdAndUpdate(
    id,
    { marks: 90 },
    { new: true, runValidators: true }
  );
}

// Update the first student matching an email.
async function updateByEmail(email) {
  return await Student.findOneAndUpdate(
    { email: email },
    { $set: { isActive: false } },
    { new: true }
  );
}

// Update all students whose marks are >= 90.
async function updateManyHighScorers() {
  const result = await Student.updateMany(
    { marks: { $gte: 90 } },
    { $set: { isActive: true } }
  );
  return result;
}

// Practice task 3: update marks by email, validating the new marks.
async function updateMarks(email, marks) {
  return await Student.findOneAndUpdate(
    { email: email },
    { $set: { marks: marks } },
    { new: true, runValidators: true }
  );
}

module.exports = {
  updateWithoutNew,
  updateWithNew,
  updateByEmail,
  updateManyHighScorers,
  updateMarks
};
