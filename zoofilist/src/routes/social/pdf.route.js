const express = require('express');
const path = require('path');

const router = express.Router();

const basePath = path.join(__dirname, '../../views/home/pdf');

// /pdf/upp
router.get('/upp', (req, res) => {
    const filePath = path.join(basePath, 'UPP.pdf');

    if (req.query.download === 'true') {
        return res.download(filePath);
    }

    res.sendFile(filePath);
});

// /pdf/tos
router.get('/tos', (req, res) => {
    const filePath = path.join(basePath, 'TOS.pdf');

    if (req.query.download === 'true') {
        return res.download(filePath);
    }

    res.sendFile(filePath);
});

// /pdf/psg
router.get('/psg', (req, res) => {
    const filePath = path.join(basePath, 'PCG.pdf');

    if (req.query.download === 'true') {
        return res.download(filePath);
    }

    res.sendFile(filePath);
});

// /pdf/icp
router.get('/icp', (req, res) => {
    const filePath = path.join(basePath, 'ICP.pdf');

    if (req.query.download === 'true') {
        return res.download(filePath);
    }

    res.sendFile(filePath);
});

// /pdf/eco
router.get('/ecp', (req, res) => {
    const filePath = path.join(basePath, 'ECP.pdf');

    if (req.query.download === 'true') {
        return res.download(filePath);
    }

    res.sendFile(filePath);
});

// /pdf/atrp
router.get('/atrp', (req, res) => {
    const filePath = path.join(basePath, 'ATRP.pdf');

    if (req.query.download === 'true') {
        return res.download(filePath);
    }

    res.sendFile(filePath);
});

// /social/pdf/cancellations/policy
router.get('/cancellations/policy', (req, res) => {
    const filePath = path.join(basePath, 'cancellations_policy.pdf');

    if (req.query.download === 'true') {
        return res.download(filePath);
    }

    res.sendFile(filePath);
});



// // /pdf/icp
// router.get('/icp', (req, res) => {
//     res.sendFile(path.join(basePath, 'ICP.pdf'));
// });


module.exports = router;