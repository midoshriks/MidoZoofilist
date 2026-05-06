const express = require('express');
const router = express.Router();

const CategoriesController = require('../../../controllers/admin/blogs/categories.admin.controller');
const upload = require('../../../utils/multer');

router.get('/', CategoriesController.index);

router.get('/create', CategoriesController.create);
router.post('/', upload.single('file'), CategoriesController.store);

router.get('/:categotyId/edit', CategoriesController.edit);
router.put('/:categotyId', upload.single('file'), CategoriesController.update);

router.delete('/:categotyId', CategoriesController.destroy);

module.exports = router;
