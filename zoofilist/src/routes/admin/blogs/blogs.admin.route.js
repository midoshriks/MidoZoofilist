const express = require('express');
const router = express.Router();

const BlogsController = require('../../../controllers/admin/blogs/blogs.admin.controller');
const upload = require('../../../utils/multer');

router.get('/', BlogsController.index);

router.get('/create', BlogsController.create);
router.post('/', upload.single('file'), BlogsController.store);

router.get('/:blogId/edit', BlogsController.edit);
router.put('/:blogId', upload.single('file'), BlogsController.update);

router.delete('/:blogId', BlogsController.destroy);

module.exports = router;
