const express = require('express');
const router = express.Router();

const InsurancesController = require('../../../controllers/admin/psp/insurances.admin.controller');
const upload = require('../../../utils/multer');

router.get('/', InsurancesController.index);
router.get('/:userId/infouser', InsurancesController.infoUser);

// router.get('/create', InsurancesController.create);
// router.post('/', upload.single('file'), InsurancesController.store);

// router.get('/:insuranceId/edit', InsurancesController.edit);
router.put('/:insuranceId', InsurancesController.update);

// router.delete('/:insuranceId', InsurancesController.destroy);


module.exports = router;
