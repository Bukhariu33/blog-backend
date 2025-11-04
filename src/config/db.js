const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('blog', 'postgres', 'uzair123', {
  host: '127.0.0.1',
  dialect: 'postgres',
  logging: false, 
});

module.exports = sequelize;
