// Lec 32 - Mongoose Models and Database Operations

const mongoose = require("mongoose");

// connect to MongoDB
mongoose.connect("mongodb://localhost:27017/schoolDB")
    .then(function() {
        console.log("Connected to MongoDB!");
        runOperations();
    })
    .catch(function(err) {
        console.log("Connection error:", err);
    });


// ===== Define Schema =====
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    course: {
        type: String,
        required: true
    },
    marks: {
        type: Number,
        default: 0
    },
    email: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});


// ===== Create Model =====
const Student = mongoose.model("Student", studentSchema);


// ===== Database Operations =====
async function runOperations() {
    try {

        // 1: CREATE - Add students
        console.log("\n--- 1: Create Students ---");

        let student1 = new Student({
            name: "Ayush",
            age: 20,
            course: "B.Tech CSE",
            marks: 85,
            email: "ayush@email.com"
        });

        await student1.save();
        console.log("Saved:", student1.name);

        // create another using .create()
        let student2 = await Student.create({
            name: "Priya",
            age: 22,
            course: "MCA",
            marks: 92,
            email: "priya@email.com"
        });
        console.log("Created:", student2.name);


        // 2: READ - Find students
        console.log("\n--- 2: Read Students ---");

        let allStudents = await Student.find();
        console.log("All students:", allStudents.length);

        let cseStudents = await Student.find({ course: "B.Tech CSE" });
        console.log("CSE students:", cseStudents.length);

        let oneStudent = await Student.findOne({ name: "Ayush" });
        console.log("Found:", oneStudent.name, oneStudent.marks);


        // 3: UPDATE - Modify a student
        console.log("\n--- 3: Update Student ---");

        await Student.updateOne(
            { name: "Ayush" },
            { $set: { marks: 90 } }
        );
        console.log("Updated Ayush's marks to 90");

        let updated = await Student.findOne({ name: "Ayush" });
        console.log("Verified:", updated.name, updated.marks);


        // 4: DELETE - Remove a student
        console.log("\n--- 4: Delete Student ---");

        await Student.deleteOne({ name: "Priya" });
        console.log("Deleted Priya");

        let remaining = await Student.find();
        console.log("Remaining students:", remaining.length);


        // Clean up - delete all test data
        await Student.deleteMany({});
        console.log("\nCleaned up all test data");

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        mongoose.connection.close();
        console.log("Connection closed");
    }
}
