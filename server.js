require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const Student = require("./models/Student");

// CRUD files (one file per operation)
const create = require("./crud/create");
const read = require("./crud/read");
const update = require("./crud/update");
const remove = require("./crud/delete");

const app = express();
app.use(express.json());

connectDB();

// Helper: run a function and return its result (or error) as JSON.
function demo(handler) {
  return async (req, res) => {
    try {
      const result = await handler(req);
      res.status(200).json({ ok: true, result: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err.message });
    }
  };
}

// Home page.
app.get("/", (req, res) => {
  res.json({ message: "Student CRUD demo is running" });
});

// WARNING: empties the students collection. Use only with the practice database.
app.get("/demo/reset", demo(async () => {
  const result = await Student.deleteMany({});
  return { deletedCount: result.deletedCount };
}));

// CREATE routes (Step 6)
app.get("/demo/create/save", demo(() => create.createWithSave()));
app.get("/demo/create/shorthand", demo(() => create.createWithCreate()));
app.get("/demo/create/many", demo(() => create.createMany()));
app.get("/demo/create/invalid", demo(() => create.createInvalid()));
app.get("/demo/create/duplicate-email", demo(() => create.createDuplicateEmail()));
app.get("/demo/create/invalid-marks", demo(() => create.createInvalidMarks()));

// READ routes (Step 7)
app.get("/demo/read/all", demo(() => read.readAll()));
app.get("/demo/read/passed", demo(() => read.readPassed()));
app.get("/demo/read/top", demo(() => read.readTopStudents()));
app.get("/demo/read/by-id/:id", demo((req) => read.readById(req.params.id)));
app.get("/demo/read/by-email/:email", demo((req) => read.readByEmail(req.params.email)));
app.get("/demo/read/failed", demo(() => read.readFailed()));
app.get("/demo/read/by-course/:course", demo((req) => read.readByCourse(req.params.course)));

// UPDATE routes (Step 8)
app.get("/demo/update/without-new/:id", demo((req) => update.updateWithoutNew(req.params.id)));
app.get("/demo/update/with-new/:id", demo((req) => update.updateWithNew(req.params.id)));
app.get("/demo/update/by-email/:email", demo((req) => update.updateByEmail(req.params.email)));
app.get("/demo/update/many", demo(() => update.updateManyHighScorers()));
app.get("/demo/update/marks/:email", demo((req) => {
  const marks = Number(req.query.marks);
  if (req.query.marks === undefined || req.query.marks.trim() === "" || !Number.isFinite(marks)) {
    throw new Error("Provide a numeric marks query parameter, e.g. ?marks=95");
  }
  return update.updateMarks(req.params.email, marks);
}));

// DELETE routes (Step 9)
app.get("/demo/delete/by-id/:id", demo((req) => remove.deleteById(req.params.id)));
app.get("/demo/delete/by-email/:email", demo((req) => remove.deleteByEmail(req.params.email)));
app.get("/demo/delete/inactive", demo(() => remove.deleteInactive()));
app.get("/demo/delete/below/:limit", demo((req) => {
  const limit = Number(req.params.limit);
  if (!Number.isFinite(limit)) throw new Error("The limit must be a number.");
  return remove.deleteBelow(limit);
}));

// 404 handler must come after all routes.
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.originalUrl} not found` });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
