const express = require('express');
const router = express.Router();

const WeightRangesController = require('../../../controllers/admin/pet/weight_ranges.admin.controller');
const upload = require('../../../utils/multer');

router.get('/', WeightRangesController.index);

router.get('/create', WeightRangesController.create);
router.post('/', upload.single('file'), WeightRangesController.store);

router.get('/:weightrangeId/edit', WeightRangesController.edit);
router.put('/:weightrangeId', upload.single('file'), WeightRangesController.update);

router.delete('/:weightrangeId', WeightRangesController.destroy);

module.exports = router;
