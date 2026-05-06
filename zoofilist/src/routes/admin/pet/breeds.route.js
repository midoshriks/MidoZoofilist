const express = require('express');
const router = express.Router();

const BreedsController = require('../../../controllers/admin/pet/breeds.admin.controller');
const upload = require('../../../utils/multer');

router.get('/', BreedsController.index);

router.get('/create', BreedsController.create);
router.post('/', upload.single('file'), BreedsController.store);

router.get('/:breedId/edit', BreedsController.edit);
router.put('/:breedId', upload.single('file'), BreedsController.update);

router.delete('/:breedId', BreedsController.destroy);

module.exports = router;
