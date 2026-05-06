// ex:nameModel PspProfileSectionModel
const createError = require('http-errors');
const { messageError } = require('../../utils/ErrorHandler');
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const { GENERAL_ERROR } = require('../../constants/errors.constant');
const { update } = require('../../controllers/admin/banner.admin.controller');
const QuizQuestionModel = require('../crud.service')(DATABASE_MODELS.QUIZ_QUESTION);


module.exports = {
    // Define service methods for quiz questions here
    findAllQuizQuestions: async () => {
        const quizQuestions = await QuizQuestionModel.findAll(
            null,
            [['id', 'DESC']],
        );
        return quizQuestions;
    },
    store: async (data) => {
        const quizQuestions = await QuizQuestionModel.create(data);
        return quizQuestions;
    },
    findOneQuiz: async (quizId) => {
        const quizQuestion = await QuizQuestionModel.findByPk(quizId);
        return quizQuestion;
    },
    update: async (quizId, data) => {
        const quizQuestion = await QuizQuestionModel.findByPk(quizId);
        if (!quizQuestion) {
            throw createError(404, messageError(GENERAL_ERROR, 'Quiz Question not found'));
        }
        const updatedQuizQuestion = await quizQuestion.update(data);
        return updatedQuizQuestion;
    },
    destroy: async (quizId) => {
        const quizQuestion = await QuizQuestionModel.findByPk(quizId);
        if (!quizQuestion) {
            throw createError(404, messageError(GENERAL_ERROR, 'Quiz Question not found'));
        }
        await QuizQuestionModel.destroy({ where: { id: quizId } });
    },
}