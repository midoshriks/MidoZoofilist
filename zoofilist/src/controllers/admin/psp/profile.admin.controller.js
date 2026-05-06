// ex:serviceName pspProfileService
// ex:servicePath  profile_builder_psp

const createError = require('http-errors')
const { adminHandle } = require('../../../utils/ErrorHandler');
const { logger } = require('../../../utils/winston');
const route = require('../../../helpers/route');
const { sequelize } = require('../../../models');
const { adminResponse, contentResponse } = require('../../../utils/response');

const pspProfileService = require('../../../services/psp/profile.service');
const storageHandler = require('../../../lib/storage/index.storage');
const { STORAGE_FOLDERS } = require('../../../constants/storage-folders.constant');


const MODEL_NAME = 'admin/psp/preference';
const TITLE = 'Profile Builder'

module.exports = {
    async index(req, res, next) {
        try {
            const sections = await pspProfileService.findSectionWithQuestionsOptions();
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`, {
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
    async section_create(req, res, next) {
        try {
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/section/create.ejs`, {
                singular: 'Section',
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    async section_store(req, res, next) {
        try {

            let icon = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PREFERENCES);
                icon = uploadFile.filename;
            }
            const isActive = req.body.status === 'active';
            const sectionData = {
                ...req.resultValidate,
                ...(icon ? { icon } : {}),
                isActive,
            };


            await pspProfileService.storeSection(sectionData);
            // return res.json(sectionData);
            req.flash('success', req.t("section.created"))
            return res.redirect(route('admin.psp.profiles.index'))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    async section_edit(req, res, next) {
        try {
            const section = await pspProfileService.findSectionByPk(req.params.id);
            if (!section) {
                throw createError.NotFound(req.t("section.not_found"))
            }
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/section/edit.ejs`, {
                singular: 'Section',
                section
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    async section_update(req, res, next) {
        try {
            let icon = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PREFERENCES);
                icon = uploadFile.filename;
            }
            const isActive = req.body.status === 'active';
            const sectionData = {
                ...req.resultValidate,
                ...(icon ? { icon } : {}),
                isActive,
            };
            await pspProfileService.updateSectionByPk(sectionData, req.params.id);
            req.flash('success', req.t("section.updated"));
            return res.redirect(route('admin.psp.profiles.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    async section_destroy(req, res, next) {
        try {
            const section = await pspProfileService.findSectionByPk(req.params.id);
            if (!section) {
                throw createError.NotFound(req.t("section.not_found"))
            }
            await pspProfileService.destroySection(req.params.id);
            req.flash('success', req.t("section.deleted"));
            return res.redirect(route('admin.psp.profiles.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    // end --sections fns--

    // start --preferences fns--
    async preference_create(req, res, next) {
        try {
            const section = await pspProfileService.findSectionByPk(req.params.sectionId);
            if (!section) {
                throw createError.NotFound(req.t("section.not_found"))
            }
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/preference/create.ejs`, {
                singular: 'Preference',
                section
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    async preference_store(req, res, next) {
        try {

            let icon = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PREFERENCES);
                icon = uploadFile.filename;
            }
            const preferenceData = {
                ...req.resultValidate,
                ...(icon ? { icon } : {})
            };
            await pspProfileService.createPreference(preferenceData);
            req.flash('success', req.t("section.created"))
            return res.redirect(route('admin.psp.profiles.index'))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    async preference_edit(req, res, next) {
        try {
            const preference = await pspProfileService.findPreferenceByPkWithSection(req.params.preferenceId);
            if (!preference) {
                throw createError.NotFound(req.t("preference.not_found"));
            }
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/preference/edit.ejs`, {
                singular: 'Preference',
                preference
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    async preference_update(req, res, next) {
        try {
            let icon = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PREFERENCES);
                icon = uploadFile.filename;
            }
            const preferenceData = {
                ...req.resultValidate,
                ...(icon ? { icon } : {})
            };
            await pspProfileService.updatePreferenceByPk(preferenceData, req.params.preferenceId);
            req.flash('success', req.t("section.updated"));
            return res.redirect(route('admin.psp.profiles.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    async preference_destroy(req, res, next) {
        try {
            const preference = await pspProfileService.findPreferenceByPkWithSection(req.params.preferenceId);
            if (!preference) {
                throw createError.NotFound(req.t("preference.not_found"))
            }
            await pspProfileService.destroyPreference(req.params.preferenceId);
            req.flash('success', req.t("preference.deleted"));
            return res.redirect(route('admin.psp.profiles.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    // end --preferences fns--

    // start --options fns--
    async option_create(req, res, next) {
        try {
            const preference = await pspProfileService.findPreferenceByPkWithSection(req.params.preferenceId);
            if (!preference) {
                throw createError.NotFound(req.t("preference.not_found"))
            }
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/options/create.ejs`, {
                singular: 'Option',
                preference
            });
        } catch (error) {
            console.log(error);

            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    async option_store(req, res, next) {
        try {
            await pspProfileService.createOption(req.resultValidate);
            req.flash('success', req.t("option.created"))
            return res.redirect(route('admin.psp.profiles.index'))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    async option_edit(req, res, next) {
        try {
            const option = await pspProfileService.findOptionByPkWithQuestionSection(req.params.optionId);
            if (!option) {
                throw createError.NotFound(req.t("option.not_found"));
            }
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/options/edit.ejs`, {
                singular: 'Option',
                option
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    async option_update(req, res, next) {
        try {
            const option = await pspProfileService.findOptionByPkWithQuestionSection(req.params.optionId);
            if (!option) {
                throw createError.NotFound(req.t("option.not_found"));
            }
            await pspProfileService.updateOptionByPk(req.resultValidate, req.params.optionId);
            req.flash('success', req.t("option.updated"));
            return res.redirect(route('admin.psp.profiles.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    async option_destroy(req, res, next) {
        try {
            const option = await pspProfileService.findOptionByPkWithQuestionSection(req.params.optionId);
            if (!option) {
                throw createError.NotFound(req.t("option.not_found"))
            }
            await pspProfileService.destroyOption(req.params.optionId);
            req.flash('success', req.t("option.deleted"));
            return res.redirect(route('admin.psp.profiles.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.profiles.index'));
        }
    },
    // end --options fns--

}