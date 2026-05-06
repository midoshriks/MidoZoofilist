// ex:serviceName profileBuilderPSPService
// ex:servicePath  profile_builder_psp

const createError = require('http-errors')
const { adminHandle } = require('../../utils/ErrorHandler');
const { logger } = require('../../utils/winston');
const route = require('../../helpers/route');
const { sequelize } = require('../../models');
const { adminResponse, contentResponse } = require('../../utils/response');

const profileBuilderPSPService = require('../../services/admin/profile_builder_psp.admin.service');


const MODEL_NAME = 'profile_builder';
const TITLE = 'Profile Builder'

module.exports = {
    async psp_index(req, res, next) {
        try {
            const sections = await profileBuilderPSPService.findSectionWithQuestionsOptions();
            return adminResponse(req, res, 200, `../views/admin/${MODEL_NAME}/psp/index.ejs`, {
                title: TITLE,
                subtitle: 'Sections',
                plural: 'Sections',
                singular: 'Section',
                sections,
                contentWrapperClass: 'kanban'
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },
    // start --sections fns--
    async psp_section_create(req, res, next) {
        try {
            return contentResponse(req, res, 200, `../views/admin/${MODEL_NAME}/psp/sections/create.ejs`, {
                singular: 'Section',
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    async psp_section_store(req, res, next) {
        try {
            await profileBuilderPSPService.createSection(req.resultValidate);
            req.flash('success', req.t("section.created"))
            return res.redirect(route('admin.profile.builder.psp.index'))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    async psp_section_edit(req, res, next) {
        try {
            const section = await profileBuilderPSPService.findSectionByPk(req.params.id);
            if (!section) {
                throw createError.NotFound(req.t("section.not_found"))
            }
            return contentResponse(req, res, 200, `../views/admin/${MODEL_NAME}/psp/sections/edit.ejs`, {
                singular: 'Section',
                section
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    async psp_section_update(req, res, next) {
        try {
            const section = await profileBuilderPSPService.findSectionByPk(req.params.id);
            if (!section) {
                throw createError.NotFound(req.t("section.not_found"))
            }
            await profileBuilderPSPService.updateSectionByPk(req.resultValidate, req.params.id,);
            req.flash('success', req.t("section.updated"));
            return res.redirect(route('admin.profile.builder.psp.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    async psp_section_destroy(req, res, next) {
        try {
            const section = await profileBuilderPSPService.findSectionByPk(req.params.id);
            if (!section) {
                throw createError.NotFound(req.t("section.not_found"))
            }
            await profileBuilderPSPService.destroySection(req.params.id);
            req.flash('success', req.t("section.deleted"));
            return res.redirect(route('admin.profile.builder.psp.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    // end --sections fns--

    // start --questions fns--
    async psp_question_create(req, res, next) {
        try {
            const section = await profileBuilderPSPService.findSectionByPk(req.params.sectionId);
            if (!section) {
                throw createError.NotFound(req.t("section.not_found"))
            }
            return contentResponse(req, res, 200, `../views/admin/${MODEL_NAME}/psp/questions/create.ejs`, {
                singular: 'Question',
                section
            });
        } catch (error) {
            console.log(error);

            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    async psp_question_store(req, res, next) {
        try {
            await profileBuilderPSPService.createQuestion(req.resultValidate);
            req.flash('success', req.t("section.created"))
            return res.redirect(route('admin.profile.builder.psp.index'))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    async psp_question_edit(req, res, next) {
        try {
            const question = await profileBuilderPSPService.findQuestionByPkWithSection(req.params.questionId);
            if (!question) {
                throw createError.NotFound(req.t("question.not_found"));
            }
            return contentResponse(req, res, 200, `../views/admin/${MODEL_NAME}/psp/questions/edit.ejs`, {
                singular: 'Question',
                question
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    async psp_question_update(req, res, next) {
        try {
            const question = await profileBuilderPSPService.findQuestionByPkWithSection(req.params.questionId);
            if (!question) {
                throw createError.NotFound(req.t("question.not_found"));
            }
            await profileBuilderPSPService.updateQuestionByPk(req.resultValidate, req.params.questionId);
            req.flash('success', req.t("section.updated"));
            return res.redirect(route('admin.profile.builder.psp.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    async psp_question_destroy(req, res, next) {
        try {
            const question = await profileBuilderPSPService.findQuestionByPkWithSection(req.params.questionId);
            if (!question) {
                throw createError.NotFound(req.t("question.not_found"))
            }
            await profileBuilderPSPService.destroyQuestion(req.params.questionId);
            req.flash('success', req.t("question.deleted"));
            return res.redirect(route('admin.profile.builder.psp.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    // end --questions fns--

    // start --options fns--
    async psp_option_create(req, res, next) {
        try {
            const question = await profileBuilderPSPService.findQuestionByPkWithSection(req.params.questionId);
            if (!question) {
                throw createError.NotFound(req.t("question.not_found"))
            }
            return contentResponse(req, res, 200, `../views/admin/${MODEL_NAME}/psp/options/create.ejs`, {
                singular: 'Option',
                question
            });
        } catch (error) {
            console.log(error);

            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    async psp_option_store(req, res, next) {
        try {
            await profileBuilderPSPService.createOption(req.resultValidate);
            req.flash('success', req.t("option.created"))
            return res.redirect(route('admin.profile.builder.psp.index'))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    async psp_option_edit(req, res, next) {
        try {
            const option = await profileBuilderPSPService.findOptionByPkWithQuestionSection(req.params.optionId);
            if (!option) {
                throw createError.NotFound(req.t("option.not_found"));
            }
            return contentResponse(req, res, 200, `../views/admin/${MODEL_NAME}/psp/options/edit.ejs`, {
                singular: 'Option',
                option
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    async psp_option_update(req, res, next) {
        try {
            const option = await profileBuilderPSPService.findOptionByPkWithQuestionSection(req.params.optionId);
            if (!option) {
                throw createError.NotFound(req.t("option.not_found"));
            }
            await profileBuilderPSPService.updateOptionByPk(req.resultValidate, req.params.optionId);
            req.flash('success', req.t("option.updated"));
            return res.redirect(route('admin.profile.builder.psp.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    async psp_option_destroy(req, res, next) {
        try {
            const option = await profileBuilderPSPService.findOptionByPkWithQuestionSection(req.params.optionId);
            if (!option) {
                throw createError.NotFound(req.t("option.not_found"))
            }
            await profileBuilderPSPService.destroyOption(req.params.optionId);
            req.flash('success', req.t("option.deleted"));
            return res.redirect(route('admin.profile.builder.psp.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.profile.builder.psp.index'));
        }
    },
    // end --options fns--

}