const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const User = require('../models/User');

// GET register page
router.get('/register', (req, res) => {
    res.render('register', { error: null });
});

// POST register
router.post('/register', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.render('register', { error: 'All fields are required' });
    }

    if (password.length < 6) {
        return res.render('register', { error: 'Password must be at least 6 characters' });
    }

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.render('register', { error: 'Email already in use' });
        }

        const user = new User({ email, password });
        await user.save();

        res.redirect('/login');
    } catch (err) {
        res.render('register', { error: err.message });
    }
});

// GET login page
router.get('/login', (req, res) => {
    res.render('login', { error: null });
});

// POST login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.render('login', { error: 'All fields are required' });
    }

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.render('login', { error: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.render('login', { error: 'Invalid email or password' });
        }

        req.session.userId = user._id;
        req.session.userEmail = user.email;

        res.redirect('/dashboard');
    } catch (err) {
        res.render('login', { error: err.message });
    }
});

// GET logout
router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

module.exports = router;