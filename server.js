const app = require('./src/app');
const {Client} = require('pg')

const connection = new Client({
    host:'127.0.0.1',
    user:'postgres',
    port:5432,
    password:'uzair123',
    database:'blog'
})


console.log('Connection object:', connection); // 👈 Check what’s inside

// Connect to the database
connection.connect()
  .then(() => {
    console.log('Database connected successfully');

    // Start server only after DB connection
    const PORT = 5000;
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database connection failed:', err);
  });
