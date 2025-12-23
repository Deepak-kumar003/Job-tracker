const express = require('express');
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors());
// 1. Mock Database (Just a variable for now)
const jobs = [
    { id: 1, company: "Google", role: "Frontend Intern", status: "Applied" },
    { id: 2, company: "Amazon", role: "SDE-1", status: "Interview" },
    { id: 3, company: "Netflix", role: "UI Engineer", status: "Rejected" }
];

// 2. Default Route
app.get('/', (req, res) => {
    res.send("API is running...");
});

// 3. GET ALL JOBS
// When frontend visits '/api/jobs', give them the array
app.get('/api/jobs', (req, res) => {
    res.json(jobs);
});

// 4. GET SINGLE JOB
// When frontend visits '/api/jobs/2', give them Amazon
app.get('/api/jobs/:id', (req, res) => {
    // req.params.id gives us the number in the URL
    const job = jobs.find(j => j.id == req.params.id);
    
    if (job) {
        res.json(job);
    } else {
        res.status(404).json({ message: "Job not found" });
    }
});

app.post('/api/jobs', (req, res) => {
    const newJob = req.body;
    newJob.id = jobs.length+1;
    jobs.push(newJob);

    res.status(201).json(newJob);
})

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});