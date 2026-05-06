const express = require('express');
const cors = require('cors'); // cors 
const config = require('config'); // config
const { i18n, i18nextMiddleware } = require('./utils/i18n'); // localization
const { helmetMiddleware } = require('./utils/security');
const path = require('path');
const helmet = require("helmet"); // Content Security Policy (CSP)

const session = require('express-session');
const flash = require('connect-flash');

const adminMiddleware = require('./middlewares/admin.middleware');
const methodOverride = require('method-override'); // override with ?_method=PUT or hidden input
const sessionStore = require('./config/session-store');
const { SESSION_CONFIG } = require('./constants');

const app = express();
const crypto = require('crypto');

// Middleware to generate a nonce for each request
app.use((req, res, next) => {
    const nonce = crypto.randomBytes(16).toString('base64'); // Generate a random nonce
    res.locals.nonce = nonce; // Store nonce for use in templates
    res.setHeader('Content-Security-Policy', `script-src 'self' 'nonce-${nonce}' 'unsafe-eval' https://cdnjs.cloudflare.com`);

    next();
});

// ## middlewares
if (config.get('environment.name') === 'development' || config.get('environment.name') === 'dev') {
    const morgan = require('morgan'); // morgan logger
    const statusMonitor = require('express-status-monitor'); // express monitor for dev

    app.use(morgan('dev'));
    app.use(statusMonitor());
    // monitor:url http://localhost:port/status

}

app.use(i18nextMiddleware.handle(i18n));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(methodOverride('_method')); // override with ?_method=PUT or hidden input
// template engine 
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, '../public')));


// Configure CSP
app.use(helmetMiddleware); // Content Security Policy (CSP)



// ## Middleware
// Session middleware
app.use(
    session({
        secret: process.env.ADMIN_SESSION, // use a secure secret in production
        resave: false,
        saveUninitialized: false,
        store: sessionStore,  // Use the MySQL session store
        cookie: {
            secure: false,  // set to true if using https
            maxAge: SESSION_CONFIG.EXPIRES_IN, // default, until "remember me" is triggered -  // 5 minutes session expiration
            expires: config.get('environment.name') == 'development' ? false : SESSION_CONFIG.EXPIRES_IN, // set to false to use the default expiration - for development purpose
        },
        rolling: true, // reset the cookie maxAge on every response
    })
);


// Flash middleware
app.use(flash());
app.use(adminMiddleware.setLocals);



// routes 
app.use('/admin', require('./routes/admin'))
app.use('/social', require('./routes/social'))
app.use('/', require('./routes/index'))

// app.use('/privacy-policy', require('./routes/privacy.route'))
// app.use('/delete-user-data', require('./routes/delete-data.route'))



// handle not found a request
app.use((req, res, next) => {
    res.status(404).send('404 - Page Not Found');
})
// handle an error
app.use(require('./utils/ErrorHandler').finalHandle);


module.exports = app