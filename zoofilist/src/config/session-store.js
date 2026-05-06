const session = require('express-session');
const SequelizeStore = require('connect-session-sequelize')(session.Store);
const { sequelize } = require('../models'); // adjust this to your sequelize instance

const sessionStore = new SequelizeStore({ db: sequelize });

// Sync the session store with the database sessions table
// sessionStore.sync().then(() => {
//   console.log('Session store synced with database.');
// });

module.exports = sessionStore;
