const express = require('express');
const { publicResponse , homeResponse} = require('../utils/response');

const router = express.Router();

// Guidelines & Responsibilities for Zoofilist 
router.get('/', async (req, res) => {
    return homeResponse(req, res, 200, '../views/guidelines/guidelines.ejs', {
    });
});

// Guidelines & Responsibilities for Zoofilist 
router.get('/psp', async (req, res) => {
    return homeResponse(req, res, 200, '../views/guidelines/guidelines.ejs', {
    });
});

// Guidelines & Responsibilities for Zoofilist 
router.get('/pet-owner', async (req, res) => {
    return publicResponse(req, res, 200, '../views/guidelines/pet-owner.ejs', {
        title: 'Guidelines & Responsibilities Zoofilist',
        userType: 'pet-owner'
    });
});

module.exports = router;