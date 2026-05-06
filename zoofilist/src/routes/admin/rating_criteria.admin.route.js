var express = require('express');
var router = express.Router();
const RatingCriteriaAdminController = require('../../controllers/admin/rating_criteria.admin.controller');
const upload = require('../../utils/multer');



router.get('/', RatingCriteriaAdminController.index); // GET 
router.get('/create', RatingCriteriaAdminController.create); // GET 
router.post('/', upload.single('file'), RatingCriteriaAdminController.store); // POST 
router.get('/:ratingCriteriaId/edit', RatingCriteriaAdminController.edit); // GET
router.put('/:ratingCriteriaId', upload.single('file'), RatingCriteriaAdminController.update); // PUT
router.delete('/:ratingCriteriaId', RatingCriteriaAdminController.destroy); // Delete


module.exports = router;