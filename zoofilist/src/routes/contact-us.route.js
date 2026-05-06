const express = require('express');
const { publicResponse , homeResponse} = require('../utils/response');

const router = express.Router();

// Contact Us  for Zoofilist 
router.get('/', async (req, res) => {
    return homeResponse(req, res, 200, '../views/contact-us/contact.ejs', {
    });
});

// Contact Us  for Zoofilist 
router.get('/psp', async (req, res) => {
    return homeResponse(req, res, 200, '../views/contact-us/contact.ejs', {
    });
});

// Contact Us  for Zoofilist 
router.get('/pet-owner', async (req, res) => {
    return publicResponse(req, res, 200, '../views/contact-us/pet-owner.ejs', {
        title: 'Contact Us Zoofilist ',
        userType: 'pet-owner'
    });
});

module.exports = router;