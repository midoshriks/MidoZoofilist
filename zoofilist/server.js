require('dotenv').config(); // configure dotenv

const http = require('http') // http
const https = require("https"); // https
const dotenv = require('dotenv'); // .env
const app = require('./src/app');
const config = require('config');
const { consoleLogger } = require('./src/utils/winston');
const fs = require("fs");


// Server
const PORT = config.get('server.port') || 8080;
const HOST = config.get('server.host') || 'localhost';
const MODE_ENV = config.get('environment.name') || 'development'

// Load SSL certificate and key
if (MODE_ENV === 'pro') {
  const options = {
    key: fs.readFileSync("certs/server.key"),
    cert: fs.readFileSync("certs/server.cert")
  };

  https.createServer(options, app).listen(PORT, HOST, () => {
    consoleLogger.info(`Server running on ${server.address().address}:${server.address().port} in ${MODE_ENV} environment.`);
  });
} else {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}  in ${MODE_ENV} environment.`);
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

