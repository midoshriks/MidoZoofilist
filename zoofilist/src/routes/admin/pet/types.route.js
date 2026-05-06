const express = require('express');
const router = express.Router();

const PetTypesController = require('../../../controllers/admin/pet/types.admin.controller');
const upload = require('../../../utils/multer');

router.get('/', PetTypesController.index);

router.get('/create', PetTypesController.create);
router.post('/', upload.single('file'), PetTypesController.store);

router.get('/:typeId/edit', PetTypesController.edit);
router.put('/:typeId', upload.single('file'), PetTypesController.update);

router.delete('/:typeId', PetTypesController.destroy);

module.exports = router;
