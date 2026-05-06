const express = require('express');

// Router
const router = express.Router();

// ## Routes

// group => /pdf
router.use('/pdf', require('./pdf.route'));

module.exports = router 
