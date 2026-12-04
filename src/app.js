require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth.routes');
const carRoutes = require('./routes/car.routes');
const testDriveRoutes = require('./routes/testDrive.routes');
const adminRoutes = require('./routes/admin.routes');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

const app = express();
app.disable('x-powered-by');
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));

app.get('/', (_req, res) => res.json({ success: true, message: 'AutoVault API is running' }));
app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/test-drives', testDriveRoutes);
app.use('/api/admin', adminRoutes);
app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 5000;
const start = async () => {
  await connectDB();
  app.listen(port, () => console.log(`AutoVault API listening on port ${port}`));
};

if (require.main === module) start().catch((error) => { console.error(`Startup failed: ${error.message}`); process.exit(1); });

module.exports = app;
