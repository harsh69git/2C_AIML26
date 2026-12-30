const express = require('express');
const app = express();

app.use(express.json());

// Employee array
let employees = [
    { id: 1, name: "Rahul", salary: 25000 },
    { id: 2, name: "Amit", salary: 30000 }
];

// GET - Display all employees
app.get('/employees', (req, res) => {
    res.json(employees);
});

// POST - Add employee
app.post('/employees', (req, res) => {
    employees.push(req.body);
    res.send("Employee added successfully");
});

// PUT - Update employee
app.put('/employees/:id', (req, res) => {
    let id = parseInt(req.params.id);

    let emp = employees.find(e => e.id === id);

    if (emp) {
        emp.name = req.body.name;
        emp.salary = req.body.salary;

        res.send("Employee updated successfully");
    } else {
        res.send("Employee not found");
    }
});

// DELETE - Delete employee
app.delete('/employees/:id', (req, res) => {
    let id = parseInt(req.params.id);

    employees = employees.filter(e => e.id !== id);

    res.send("Employee deleted successfully");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});