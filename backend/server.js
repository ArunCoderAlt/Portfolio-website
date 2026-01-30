const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const app = require('./src/app');
const connectDB = require('./src/config/db');
const logger = require('./src/utils/logger');

const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

app.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
});
