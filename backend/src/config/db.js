const mongoose = require('mongoose');
const logger = require('../utils/logger');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            // These options are no longer needed in Mongoose 6+, but keeping for safety if older version
            // useNewUrlParser: true,
            // useUnifiedTopology: true
        });
        logger.info(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        logger.error(`Error: ${error.message}`);
        // Do not exit process in dev, just log
        // process.exit(1); 
    }
};

module.exports = connectDB;
