const express = require('express');
const router = express.Router();

const QuizQuestionController = require('../../../controllers/admin/psp/quiz_questions.admin.controller');
const upload = require('../../../utils/multer');

router.get('/', QuizQuestionController.index);

router.get('/create', QuizQuestionController.create);
router.post('/', upload.single('file'), QuizQuestionController.store);

router.get('/:quizId/edit', QuizQuestionController.edit);
router.put('/:quizId', upload.single('file'), QuizQuestionController.update);

router.delete('/:quizId', QuizQuestionController.destroy);

module.exports = router;
