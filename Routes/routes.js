const express = require('express');
const router = express.Router();
const User = require('../models/Users');

router.get('/', async (req, resp) => {
    try {
        const users = await User.find()
        resp.json(users);
    } catch (err) {
        resp.status(500).json({ message: err.message })
    }
});

router.post('/', async (req, resp) => {
    const user = new User({
        name: req.body.name,
        email: req.body.email,
        age: req.body.age
    });

    try {
        const newUser = await user.save();
        resp.status(201).json(newUser)
    } catch (err) {
        resp.status(400).json({ message: err.message })
    }
});

router.get('/:id', async (req, resp) => {
    try {
        const user = await User.findById(req.params.id)
        if (!user) return resp.sendStatus(404).json({ message: 'no user found' });
        resp.json(user)
    } catch (err) {
        resp.sendStatus(500).json({ message: err.message })
    }
});

router.patch('/:id', async (req, resp) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        resp.json(user)
    } catch (err) {
        resp.sendStatus(500).json({ message: err.message })
    }
});

router.delete('/:id', async (req, resp) => {

    try {
        const user = await User.findByIdAndDelete(req.params.id);
        resp.json({ message: 'User deleted' });
    } catch (err) {
        resp.sendStatus(404).json({ message: 'Error deleting user' })
    }
});

module.exports = router