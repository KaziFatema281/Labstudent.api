// crud/delete.js -- DELETE operations (the "D" in CRUD)
const Student = require("../models/Student");

// Delete one document by its _id.
async function deleteById(id) {
  return await Student.findByIdAndDelete(id);
}

// Delete the first document matching an email.
async function deleteByEmail(email) {
  return await Student.findOneAndDelete({ email: email });
}

// Delete all students whose isActive value is false.
async function deleteInactive() {
  const result = await Student.deleteMany({ isActive: false });
  return { deletedCount: result.deletedCount };
}

// Practice task 4: delete students with marks below a supplied limit.
async function deleteBelow(limit) {
  const result = await Student.deleteMany({ marks: { $lt: limit } });
  return { deletedCount: result.deletedCount };
}

module.exports = {
  deleteById,
  deleteByEmail,
  deleteInactive,
  deleteBelow
};
