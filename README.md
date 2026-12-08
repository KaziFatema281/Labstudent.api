# Student CRUD Lab — SWE 302

This project completes Steps 6–9 of the CRUD handout and implements all five practice tasks.

## Before running
1. Install Node.js.
2. In this project folder run `npm install`.
3. Copy `.env.example` to a new file named `.env`.
4. Replace the placeholder `MONGO_URI` with your own MongoDB Atlas connection string. Keep `.env` private; it is ignored by Git.
5. Start the app with `npm run dev`.
6. Open `http://localhost:3000/`.

## CRUD demo routes

### Create
- `/demo/create/save`
- `/demo/create/shorthand`
- `/demo/create/many`
- `/demo/create/invalid`
- `/demo/create/duplicate-email` (practice task 5)
- `/demo/create/invalid-marks` (practice task 5)

### Read
- `/demo/read/all`
- `/demo/read/passed`
- `/demo/read/top`
- `/demo/read/by-id/:id`
- `/demo/read/by-email/:email`
- `/demo/read/failed` (practice task 1)
- `/demo/read/by-course/:course` (practice task 2)

### Update
- `/demo/update/without-new/:id`
- `/demo/update/with-new/:id`
- `/demo/update/by-email/:email`
- `/demo/update/many`
- `/demo/update/marks/:email?marks=95` (practice task 3)

### Delete
- `/demo/delete/by-id/:id`
- `/demo/delete/by-email/:email`
- `/demo/delete/inactive`
- `/demo/delete/below/:limit` (practice task 4)

## Suggested test order
1. Open `/demo/reset` only if you are happy to clear the practice `students` collection.
2. Run the four main create routes: save, shorthand, many, invalid.
3. Run read/all, read/passed, read/top, read/failed, and read/by-course/SWE301.
4. Copy a real `_id` from read/all to test read-by-id and update-by-id routes.
5. Test update operations, then delete operations.
6. Run the practice create validation routes. Duplicate-email needs Alice to exist first.
7. Run delete/below only after confirming the chosen limit and data.

**Safety:** `/demo/reset` deletes every document in the configured `students` collection. Use only a disposable lab database. Never commit `.env` or share your Atlas password.
