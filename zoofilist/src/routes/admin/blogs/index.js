const express = require('express');

// Router
const router = express.Router();


router.use('/blogs', require('./blogs.admin.route'))
router.use('/categories', require('./categories.admin.route'))
router.use('/tags', require('./tags.admin.route'))


module.exports = router 
