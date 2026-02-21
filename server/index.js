const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { sequelize } = require('./models');
const seed = require('./seed/seedDatabase');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/menu', require('./routes/menuRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/theme', require('./routes/themeRoutes'));

app.use(errorMiddleware);

const port = process.env.PORT || 5000;
sequelize.authenticate()
  .then(async () => {
    await seed();
    app.listen(port, () => console.log(`Server running on ${port}`));
  })
  .catch((e) => console.error('DB connection failed', e.message));
