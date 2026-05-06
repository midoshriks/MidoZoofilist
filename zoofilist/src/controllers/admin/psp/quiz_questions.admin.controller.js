const createError = require('http-errors')
const { adminHandle } = require('../../../utils/ErrorHandler');
const { logger } = require('../../../utils/winston');
const route = require('../../../helpers/route');
const { sequelize } = require('../../../models');
const { adminResponse, contentResponse } = require('../../../utils/response');
const QuizQuestionService = require('../../../services/psp/quiz.service');
const { STORAGE_FOLDERS } = require('../../../constants/storage-folders.constant');
const storageHandler = require('../../../lib/storage/index.storage');



const MODEL_NAME = 'admin/psp/quiz';
const TITLE = 'Quiz Questions'

module.exports = {
    async index(req, res, next) {
        try {
            const quiz_questions = await QuizQuestionService.findAllQuizQuestions();
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`, {
                title: TITLE,
                subtitle: 'Quiz Questions',
                plural: 'Quiz_Questions',
                singular: 'Quiz Question',
                quiz_questions,
                // contentWrapperClass: 'kanban'
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },
    async create(req, res, next) {
        try {
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/create.ejs`, {
                title: TITLE,
                subtitle: 'Quiz Questions',
                plural: 'Quiz Questions',
                singular: 'Quiz Question',
            });
        }
        catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.psp.quiz.index'));
        }
    },
    async store(req, res, next) {
        try {
            // return res.json(req.body);         
            let imageUrl = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PSP.QUESTIONS);
                imageUrl = uploadFile.filename;
            }
            req.body.imageUrl = imageUrl;
            
            const quizQuestion = await QuizQuestionService.store(req.body);
            req.flash('success', req.t("quiz_question.created"))
            return res.redirect(route('admin.psp.quiz.index'))

        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.psp.quiz.index'));
        }
    },
    async edit(req, res, next) {
        try {
            const quiz_question = await QuizQuestionService.findOneQuiz(req.params.quizId);
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
                title: TITLE,
                subtitle: 'Quiz Questions',
                plural: 'Quiz Questions',
                singular: 'Quiz Question',
                quiz_question
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.quiz.index'));
        }
    },
    async update(req, res, next) {
        try {
            const quiz_question = await QuizQuestionService.findOneQuiz(req.params.quizId);
            if (!quiz_question) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'quiz not found');
            
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PSP.QUESTIONS);
                req.body.imageUrl = uploadFile.filename;
            }
            // Save the section
            await quiz_question.update(req.body);

            // await QuizQuestionService.update(req.params.quizId, req.body);
            req.flash('success', req.t("quiz_question.updated"));
            return res.redirect(route('admin.psp.quiz.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.quiz.index'));
        }
    },
    async destroy(req, res, next) {
        try {
            const quiz_question = await QuizQuestionService.findOneQuiz(req.params.quizId);
            if (!quiz_question) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'quiz question not found');
            await quiz_question.destroy();
            req.flash('success', req.t("quiz_question.deleted"));
            return res.redirect(route('admin.psp.quiz.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.quiz.index'));
        }
    },
}