const express = require('express');
const { publicResponse , homeResponse} = require('../utils/response');

const router = express.Router();

// About Zoofilist 
router.get('/', async (req, res) => {
    return homeResponse(req, res, 200, '../views/about/about.ejs', {
    });
});

router.get('/psp', async (req, res) => {
    return homeResponse(req, res, 200, '../views/about/about.ejs', {
    });
});
// About Zoofilist Policy for About Zoofilist PET-owner
router.get('/pet-owner', async (req, res) => {
    return publicResponse(req, res, 200, '../views/about/pet-owner.ejs', {
        title: 'About Zoofilist Policy',
        userType: 'pet-owner'
    });
});

module.exports = router;