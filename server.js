const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

let tasks = [
    { id: 1, title: 'Apprendre Express', done: false },
    { id: 2, title: 'Créer une application', done: false }
];

// Routes pages
app.get('/', (req, res) => {
    res.render('index', { user: 'Votre Nom' });
});

app.get('/tasks', (req, res) => {
    res.render('tasks', { 
        tasks: tasks,
        totalTasks: tasks.length
    });
});

app.get('/about', (req, res) => {
    res.render('about');
});

app.get('/contact', (req, res) => {
    res.render('contact');
});

// API routes
app.post('/api/tasks', (req, res) => {
    const { title } = req.body;
    
    if (!title || title.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Le titre est requis'
        });
    }
    
    const newTask = {
        id: tasks.length + 1,
        title: title.trim(),
        done: false
    };
    
    tasks.push(newTask);
    res.status(201).json({ success: true, data: newTask });
});

app.listen(PORT, () => console.log(`Serveur sur http://localhost:${PORT}`));