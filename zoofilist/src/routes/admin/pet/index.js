const express = require('express');

// Router
const router = express.Router();


router.use('/sections', require('./section.admin.route'))   // profile builder pet route
router.use('/types', require('./types.route'))   // pet type route
router.use('/breeds', require('./breeds.route'))   // pet breeds route
router.use('/weightranges', require('./weight_ranges.route'))   // pet weightranges route

module.exports = router 
