const express = require('express');
const app = express();
// const postRoutes = require('./routes/postRoutes');

// Middleware
app.use(express.json());
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Routes
// app.use('/api/posts', postRoutes);

module.exports = app;
