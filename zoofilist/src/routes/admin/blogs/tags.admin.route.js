const express = require('express');
const router = express.Router();

const TagsController = require('../../../controllers/admin/blogs/tags.admin.controller');
const upload = require('../../../utils/multer');

router.get('/', TagsController.index);

router.get('/create', TagsController.create);
router.post('/', upload.single('file'), TagsController.store);

router.get('/:tagId/edit', TagsController.edit);
router.put('/:tagId', upload.single('file'), TagsController.update);

router.delete('/:tagId', TagsController.destroy);

module.exports = router;