const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let applications = [];

// Add application
app.post('/apply', (req, res) => {
    applications.push(req.body);
    res.json({message: "Application submitted successfully"});
});

// Get all applications
app.get('/applications', (req, res) => {
    res.json(applications);
});

app.listen(5000, () => console.log("Server running on port 5000"));
