const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client')));

app.use('/api/auth',     require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders',   require('./routes/orders'));
app.use('/api/admin',    require('./routes/admin'));

app.get('/admin', (req, res) =>
  res.sendFile(path.join(__dirname, '../client/pages/admin.html'))
);
app.get('*', (req, res) =>
  res.sendFile(path.join(__dirname, '../client/index.html'))
);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(process.env.PORT || 5000, () =>
      console.log('🚀 Server running on http://localhost:' + (process.env.PORT || 5000))
    );
  })
  .catch(err => console.error('❌ DB error:', err));
