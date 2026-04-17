require('dotenv').config();
const express = require('express');
const app = express();
const path = require('path');

const connectDB = require('./config/DBconnection');

// const userRouter = require('./routes/user.route');
const router = require('./routes/index.route');

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', router);

app.listen(8000, () => {
  console.log('Server is running on http://localhost:8000');
});