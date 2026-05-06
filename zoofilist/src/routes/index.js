const express = require('express');
// Router
const router = express.Router();
// Landing - Page 
router.use('/', require('./home.route'));

// Route Privacy Policy PSP - PET
router.use('/privacy-policy', require('./privacy.route'));
// Route Delete User PSP - PET
router.use('/delete-user-data', require('./delete-data.route'));
// Route Service PSP - PET
router.use('/service-policy', require('./service.route'));
// Route About Zoofilist PSP - PET
router.use('/about-us', require('./about.route'));
// Route Guidelines & Responsibilities PSP - PET
router.use('/guidelines-responsibilities', require('./guidelines.route'));
// Route Terms and Conditions PSP - PET
router.use('/terms-and-conditions', require('./terms.route')); 
// Route Contact Us Information PSP - PET
router.use('/contact-us', require('./contact-us.route')); 




module.exports = router 
