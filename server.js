// backend/server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const sequelize = require('./config/db');
const productRoutes = require('./routes/productRoutes');

dotenv.config();
const app = express();

// middleware
app.use(cors());
app.use(express.json()); // important to parse JSON bodies

app.use('/api/products', productRoutes);

app.get('/', (req, res) => res.send('API running'));

// sync DB and start server
async function start() {
  try {
    await sequelize.authenticate();
    console.log('✅ DB connection OK');
    await sequelize.sync(); // in dev: { force: true } to recreate tables
    console.log('✅ DB synchronized');
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(`🚀 Server started on port ${port}`));
  } catch (err) {
    console.error('❌ Failed to start server:', err);
    process.exit(1);
  }
}
start();
