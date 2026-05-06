var express = require('express');
var router = express.Router();
const AdditionalRatesAdminController = require('../../controllers/admin/services/additional_rates.admin.controller');
const upload = require('../../utils/multer');



router.get('/', AdditionalRatesAdminController.index); // GET 
router.get('/create', AdditionalRatesAdminController.create); // GET 
router.post('/', upload.single('file'), AdditionalRatesAdminController.store); // POST 
router.get('/:additionalRateId/edit', AdditionalRatesAdminController.edit); // GET
router.put('/:additionalRateId', upload.single('file'), AdditionalRatesAdminController.update); // PUT
router.delete('/:additionalRateId', AdditionalRatesAdminController.destroy); // Delete


module.exports = router;