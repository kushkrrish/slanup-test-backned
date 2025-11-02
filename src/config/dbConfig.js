const mongoose = require('mongoose');
const { mongoURI } = require('./serverConfig');

async function dbconnect() {
    try {
        await mongoose.connect(mongoURI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error);
    }
}

module.exports = dbconnect;

