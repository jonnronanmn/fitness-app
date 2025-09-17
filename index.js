const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const { errorHandler } = require('./errorHandler');

const app = express();
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// Import Routes
const userRoutes = require('./routes/userRoutes');
const workoutRoutes = require('./routes/workoutRoutes');

// MongoDB connection
mongoose.connect(process.env.MONGODB_STRING);
const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error"));
db.once('open', () => console.log('Now connected to MongoDB Atlas.'));

// Use Routes
app.use("/users", userRoutes);
app.use("/workouts", workoutRoutes);

// Global error handler
app.use(errorHandler);

if (require.main === module) {
    app.listen(process.env.PORT || 3000, () => console.log(`Server running at port ${process.env.PORT || 3000}`));
}

module.exports = { app, mongoose };