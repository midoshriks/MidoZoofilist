const express = require('express');
const { publicResponse , homeResponse} = require('../utils/response');

const router = express.Router();

// Terms and Conditions for Zoofilist 
router.get('/', async (req, res) => {
    return homeResponse(req, res, 200, '../views/terms-conditions/trems.ejs', {
    });
});

// Terms and Conditions for Zoofilist PSP
router.get('/psp', async (req, res) => {
    return homeResponse(req, res, 200, '../views/terms-conditions/trems.ejs', {
    });
});

// Terms Of  for Zoofilist 
router.get('/service', async (req, res) => {
    return homeResponse(req, res, 200, '../views/terms-conditions/service.ejs', {
    });
});

// Terms and Conditions for Zoofilist PET
router.get('/pet-owner', async (req, res) => {
    return publicResponse(req, res, 200, '../views/terms-conditions/pet-owner.ejs', {
        title: 'Terms and Conditions Zoofilist ',
        userType: 'pet-owner'
    });
});



module.exports = router;