const express = require('express');
const { adminResponse } = require('../../utils/response');
const adminMiddleware = require('../../middlewares/admin.middleware');


// Router
const router = express.Router();

// ## Routes

// auth route
router.use('/', require('./auth.admin.route'))

router.use(adminMiddleware.isAuthenticated);
// dashboard route
router.use('/dashboard', require('./dashboard.admin.route'))  // user route

// router.get('/dashboard', async (req, res) => {
    
//     if (!req.session.user) {
//         return res.redirect('/login'); 
//     }

//     const userData = req.session.user; 
//   return adminResponse(req, res, 200, '../views/admin/index.ejs',
//     {
//       title: 'Dashboard',
//       user: userData,
//     })
//   });

router.use('/users', require('./user.admin.route'))  // user route
router.use('/profile/builder', require('./profile_builder.admin.route'))   // profile builder route

router.use('/pets', require('./pet/index'))   // pet route
router.use('/psp', require('./psp/index'))   // pet route
// MS
router.use('/banners', require('./banner.admin.route'))   // banner route
router.use('/services', require('./service.admin.route'))   // service route
// MS
router.use('/vaccines', require('./vaccine.admin.route'))
// MS
router.use('/blogs', require('./blogs/index')) // Blogs route
// MS
router.use('/feedbacks', require('./feedbacks.admin.route')) // Blogs route

// MS 
router.use('/additional/rates', require('./additional_rates.admin.route')) // Additional Rates route
// MS 
router.use('/rating/criteria', require('./rating_criteria.admin.route')) // Rating Criteria Rates route
// MS
router.use('/app/notifications', require('./app_notifications.admin.route')) // App Notification route
// MS
router.use('/notification/templates', require('./notification_template.admin.route')) // Notification Template route
module.exports = router 
