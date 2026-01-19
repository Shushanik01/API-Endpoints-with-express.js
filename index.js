require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/Users');
const userRouter = require('./Routes/routes');

const app = express();

const PORT = process.env.PORT || 3000
app.use(express.json());
app.use('/users', userRouter)
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Mongo connected')
    ).catch(err => console.log('Issue connecting with mongoDB', err));

app.get('/', (request, response) => {
    response.json({message: 'Hello from my firstever express project <3'})
});

app.listen(PORT, () => {
    console.log('My project server is running');
});

