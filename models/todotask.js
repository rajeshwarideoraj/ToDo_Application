const Sequelize = require('sequelize');
const db = require('../config/database');

const todotask = db.define('todotask', {
    content: {
        type: Sequelize.STRING
    },
    date: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
    }
});

module.exports = todotask;