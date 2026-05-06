const express = require('express');
const router = express.Router();

const PspController = require('../../../controllers/admin/psp/psp.admin.controller');
const upload = require('../../../utils/multer');

router.get('/', PspController.index);
router.get('/list', PspController.list);
// router.get('/:pspId', PspController.show);
// New show route with updated view
router.get('/:pspId', PspController.show);
router.patch('/:id/toggle/test', PspController.toggleTest);

module.exports = router;
