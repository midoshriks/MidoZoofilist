const config = require('config');

module.exports = {
  username: config.get('database.username'),
  password: config.get('database.password'),
  database: config.get('database.name'),
  host: config.get('database.host'),
  dialect: 'mysql',
  logging: config.get('sequelize.debug') ? console.log : false,

  pool: {
    max: 8,          // Max concurrent connections
    min: 0,           // No persistent idle connections
    acquire: 30000,   // Wait 30s before throwing timeout error
    idle: 10000       // Free idle connection after 10s
  },

  dialectOptions: {
    connectTimeout: 10000 // MySQL socket connection timeout
  },

  retry: {
    max: 3               // Retry up to 3 times on failure
  }
};
// Additional options can be added as needed
// This configuration is for Sequelize ORM with MySQL
// Ensure that the 'config' package is installed and configured properly
// Example: npm install config sequelize mysql2
// Adjust the pool settings based on your application's concurrency needs
// Make sure to handle connection errors gracefully in your application
// This setup is suitable for production environments with high traffic
// Consider using environment variables for sensitive information like username and password
// Example: DATABASE_USERNAME, DATABASE_PASSWORD, etc.
// Always keep your dependencies up to date for security and performance improvements
// Review the Sequelize documentation for more advanced configurations
// https://sequelize.org/master/manual/dialects.html#mysql
// This file should be imported in your main application file to establish the database connection    