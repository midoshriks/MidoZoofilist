const express = require('express');
const { publicResponse , homeResponse} = require('../utils/response');

const router = express.Router();

// Delete User Data Instructions for Pet Service Providers 
router.get('/', async (req, res) => {
    return homeResponse(req, res, 200, '../views/delete-data/delet-data.ejs', {
        // title: 'Delete User Data Instructions - Pet Service Providers',
        // userType: 'psp'
    });
});

// Delete User Data Instructions for Pet Service Providers (PSP)
router.get('/psp', async (req, res) => {
    return homeResponse(req, res, 200, '../views/delete-data/psp.ejs', {
        title: 'Delete User Data Instructions - Pet Service Providers',
        userType: 'psp'
    });
});

// Delete User Data Instructions for Pet Owners
router.get('/pet-owner', async (req, res) => {
    return publicResponse(req, res, 200, '../views/delete-data/pet-owner.ejs', {
        title: 'Delete User Data Instructions - Pet Owners',
        userType: 'pet-owner'
    });
});

module.exports = router;