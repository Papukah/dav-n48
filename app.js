const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const path = require('path');

const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');

const app = express();

mongoose.connect('mongodb://127.0.0.1:27017/authDB')
    .then(() => console.log('DB connected'))
    .catch(err => console.log(err));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
    secret: 'mysecretkey123',
    resave: false,
    saveUninitialized: false
}));

app.use('/', authRoutes);
app.use('/', dashboardRoutes);

app.get('/', (req, res) => {
    res.redirect('/login');
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});