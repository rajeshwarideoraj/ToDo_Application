const { Sequelize } = require('sequelize');

module.exports = new Sequelize('todoapp', 'root', 'Chahat1996@', {
    host: 'localhost',
    dialect:'mysql'
  });