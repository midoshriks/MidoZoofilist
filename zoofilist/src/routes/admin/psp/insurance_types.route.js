const express = require('express');
const router = express.Router();

const InsuranceTypesController = require('../../../controllers/admin/psp/insurance_types.admin.controller');
const upload = require('../../../utils/multer');

router.get('/', InsuranceTypesController.index);

router.get('/create', InsuranceTypesController.create);
router.post('/', upload.single('file'), InsuranceTypesController.store);

router.get('/:insuranceId/edit', InsuranceTypesController.edit);
router.put('/:insuranceId', upload.single('file'), InsuranceTypesController.update);

router.delete('/:insuranceId', InsuranceTypesController.destroy);

module.exports = router;
