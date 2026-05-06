const express = require('express');

// Router
const router = express.Router();


router.use('/profiles', require('./profile.route'))   // profile builder pet route
router.use('/quiz', require('./quiz.route'))   // quiz route
router.use('/insurances', require('./insurances.route'))   // insurances
router.use('/insurance_types', require('./insurance_types.route'))   // insurance types
router.use('/', require('./psp.route'))   // fatch psp

module.exports = router 