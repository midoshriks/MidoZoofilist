const express = require('express');
const { publicResponse , homeResponse } = require('../utils/response');

const router = express.Router();

// Privacy Policy for Pet Service
router.get('/', async (req, res) => {
    return homeResponse(req, res, 200, '../views/privacy/policy.ejs', {
    });
});

// Privacy Policy for Pet Service Providers (PSP)
router.get('/psp', async (req, res) => {
    return homeResponse(req, res, 200, '../views/privacy/policy.ejs', {
    });
});

// Privacy Policy for Pet Owners
router.get('/pet-owner', async (req, res) => {
    return publicResponse(req, res, 200, '../views/privacy/pet-owner.ejs', {
        title: 'Privacy Policy - Pet Owners',
        userType: 'pet-owner'
    });
});


// Privacy Policy for User
router.get('/user', async (req, res) => {
    return homeResponse(req, res, 200, '../views/privacy/user.ejs', {
    });
});

module.exports = router;