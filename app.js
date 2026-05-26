const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

let tasks = [];
let lastAdded = null;

app.get('/', (req, res) => {
    res.render('index', { tasks, lastAdded });
});

app.get('/add', (req, res) => {
    res.render('add');
});

app.post('/add', (req, res) => {
    const newTask = {
        name: req.body.name,
        deadline: req.body.deadline,
        priority: req.body.priority
    };

    tasks.push(newTask);
    lastAdded = newTask;

    res.redirect('/');
});

app.post('/delete/:index', (req, res) => {
    const index = parseInt(req.params.index);
    if (index >= 0 && index < tasks.length) {
        tasks.splice(index, 1);
        lastAdded = null;
    }
    res.redirect('/');
});

app.get('/edit/:index', (req, res) => {
    const index = parseInt(req.params.index);
    if (index >= 0 && index < tasks.length) {
        res.render('edit', { task: tasks[index], index });
    } else {
        res.redirect('/');
    }
});

app.post('/update/:index', (req, res) => {
    const index = parseInt(req.params.index);
    if (index >= 0 && index < tasks.length) {
        tasks[index] = {
            name: req.body.name,
            deadline: req.body.deadline,
            priority: req.body.priority
        };
        lastAdded = null;
    }
    res.redirect('/');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
    