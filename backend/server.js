
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();
const PORT = 5000;

// Array to store students
let students = [
    {
        id: 1,
        name: "Arun",
        email: "arun@gmail.com",
        department: "AI & DS"
    },
    {
        id: 2,
        name: "Priya",
        email: "priya@gmail.com",
        department: "CSE"
    }
];

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());

// Home route
app.get("/", (req, res) => {
    res.status(200).send("Student Management API is running");
});

// 1. POST - Add student
app.post("/students", (req, res) => {
    const { name, email, department } = req.body;

    if (!name || !email || !department) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        email,
        department
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// 2. GET - Get all students
app.get("/students", (req, res) => {
    res.status(200).json(students);
});

// 3. GET - Get student by ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);
});

// 4. PUT - Update student
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, email, department } = req.body;

    if (!name || !email || !department) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    student.name = name;
    student.email = email;
    student.department = department;

    res.status(200).json({
        message: "Student updated successfully",
        student
    });
});

// 5. DELETE - Delete student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
