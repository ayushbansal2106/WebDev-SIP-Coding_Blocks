// Lec 31 - MongoDB CRUD Operations
// These are MongoDB shell commands - run them in mongosh

// ===== 1: Switch to our database =====
// use schoolDB

// ===== 2: CREATE - Insert documents =====

// insert one student
// db.students.insertOne({
//     name: "Ayush",
//     age: 20,
//     course: "B.Tech CSE",
//     marks: 85,
//     city: "Chandigarh"
// })

// insert many students at once
// db.students.insertMany([
//     { name: "Priya", age: 22, course: "MCA", marks: 92, city: "Delhi" },
//     { name: "Rahul", age: 21, course: "BCA", marks: 67, city: "Mumbai" },
//     { name: "Neha", age: 20, course: "B.Tech CSE", marks: 78, city: "Chandigarh" },
//     { name: "Amit", age: 23, course: "MCA", marks: 45, city: "Pune" },
//     { name: "Pooja", age: 19, course: "BCA", marks: 88, city: "Delhi" }
// ])


// ===== 3: READ - Find documents =====

// find all students
// db.students.find()

// find students in B.Tech CSE
// db.students.find({ course: "B.Tech CSE" })

// find students with marks greater than 70
// db.students.find({ marks: { $gt: 70 } })

// find students from Chandigarh
// db.students.find({ city: "Chandigarh" })

// find one student by name
// db.students.findOne({ name: "Ayush" })

// find students with marks between 60 and 90
// db.students.find({ marks: { $gte: 60, $lte: 90 } })

// show only name and marks (projection)
// db.students.find({}, { name: 1, marks: 1, _id: 0 })

// sort by marks (descending)
// db.students.find().sort({ marks: -1 })

// limit results to 3
// db.students.find().limit(3)

// count documents
// db.students.countDocuments()


// ===== 4: UPDATE - Modify documents =====

// update one student's marks
// db.students.updateOne(
//     { name: "Amit" },
//     { $set: { marks: 55 } }
// )

// update city for a student
// db.students.updateOne(
//     { name: "Rahul" },
//     { $set: { city: "Bangalore" } }
// )

// increase marks by 5 for all BCA students
// db.students.updateMany(
//     { course: "BCA" },
//     { $inc: { marks: 5 } }
// )


// ===== 5: DELETE - Remove documents =====

// delete one student
// db.students.deleteOne({ name: "Amit" })

// delete all students with marks below 50
// db.students.deleteMany({ marks: { $lt: 50 } })

// delete all documents in collection (be careful!)
// db.students.deleteMany({})

// drop the entire collection
// db.students.drop()


console.log("MongoDB CRUD queries are in comments above.");
console.log("Copy and paste them into mongosh to run.");
