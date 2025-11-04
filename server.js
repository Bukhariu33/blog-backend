const app = require('./src/app');
const sequelize = require('./src/config/db');

// Import models to sync relationships
require('./src/models/post');
require('./src/models/comment');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully.');

    await sequelize.sync({ alter: true });
    console.log('✅ Tables created or updated successfully.');

    const PORT = 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  } catch (error) {
    console.error('❌ Database connection failed:', error);
  }
})();
