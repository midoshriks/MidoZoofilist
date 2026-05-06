const express = require('express');
const { publicResponse , homeResponse} = require('../utils/response');

const router = express.Router();

// Service Policy for Pet Service 
router.get('/', async (req, res) => {
    return homeResponse(req, res, 200, '../views/service-policy/services-policy.ejs', {
    });
});

// Service Policy for Pet Service Providers (PSP)
router.get('/psp', async (req, res) => {
    return homeResponse(req, res, 200, '../views/service-policy/services-policy.ejs', {
    });
});

// Service Policy for Pet Owners
router.get('/pet-owner', async (req, res) => {
    return publicResponse(req, res, 200, '../views/service-policy/pet-owner.ejs', {
        title: 'Service Policy - Pet Owners',
        userType: 'pet-owner'
    });
});

module.exports = router;