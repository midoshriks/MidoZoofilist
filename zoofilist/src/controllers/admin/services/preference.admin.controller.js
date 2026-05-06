const createError = require('http-errors')
const { adminHandle } = require('../../../utils/ErrorHandler');
const { logger } = require('../../../utils/winston');
const route = require('../../../helpers/route');
const { adminResponse, contentResponse } = require('../../../utils/response');
const preferenceService = require('../../../services/admin/services/preference.service');
const { storeSection } = require('../../../services/psp/profile.service');
const pspProfileService = require('../../../services/psp/profile.service');
const { Op } = require('sequelize');

const { STORAGE_FOLDERS } = require('../../../constants/storage-folders.constant');
const storageHandler = require('../../../lib/storage/index.storage');
const MODEL_NAME = 'admin/services/preferences';
const TITLE = 'Service Preferences'

module.exports = {
    // -- section functions --
    createSection: async (req, res, next) => {
        try {
            const serviceId = req.params.serviceId;
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/section/create.ejs`, {
                singular: 'Section',
                serviceId
            });
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    storeSection: async (req, res, next) => {
        try {
            let icon = null;
            const isActive = req.body.status === 'active';
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PREFERENCES);
                icon = uploadFile.filename;
            }
            const sectionData = {
                ...req.body,
                ...(icon ? { icon } : {}),
                isActive
            }
            const serviceId = req.params.serviceId;
            await pspProfileService.storeSection({ ...sectionData, serviceId });
            req.flash('success', req.t("section.created"))
            return res.redirect(route('admin.services.show', { id: req.params.serviceId }))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));

        }
    },
    editSection: async (req, res, next) => {
        try {
            const serviceId = req.params.serviceId;
            const section = await pspProfileService.findSectionByPk(req.params.sectionId);
            if (!section) {
                throw createError.NotFound(req.t("section.not_found"))
            }
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/section/edit.ejs`, {
                singular: 'Section',
                section,
                serviceId
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    updateSection: async (req, res, next) => {
        try {
            let icon = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PREFERENCES);
                icon = uploadFile.filename;
            }
            const isActive = req.body.status === 'active';
            const sectionData = {
                ...req.body,
                ...(icon ? { icon } : {}),
                isActive
            }

            const serviceId = req.params.serviceId;
            await pspProfileService.updateSectionByPk(sectionData, req.params.sectionId);
            req.flash('success', req.t("section.updated"))
            return res.redirect(route('admin.services.show', { id: serviceId }))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    destroySection: async (req, res, next) => {
        try {
            const serviceId = req.params.serviceId;
            await pspProfileService.destroySection(req.params.sectionId);
            req.flash('success', req.t("section.deleted"))
            return res.redirect(route('admin.services.show', { id: serviceId }))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    // end -- section functions --

    // -- preference functions --
    createPreference: async (req, res, next) => {
        try {
            const serviceId = req.params.serviceId;
            const sectionId = req.params.sectionId;
            const section = await pspProfileService.findSectionByPk(req.params.sectionId);
            const allOtherServicesSections = await pspProfileService.findAllOtherServiceSections(sectionId);
            // return res.json({section, allOtherServicesSections});
            if (!section) {
                throw createError.NotFound(req.t("section.not_found"))
            }

            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/preference/create.ejs`, {
                singular: 'Preference',
                serviceId,
                sectionId,
                section,
                allOtherServicesSections
            });
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    storePreference: async (req, res, next) => {
        try {
            const serviceId = req.params.serviceId;
            const sectionId = req.params.sectionId;

            const preferenceGroups = req.body.preferenceGroups || [];
            preferenceGroups.push(sectionId);
            delete req.body.preferenceGroups;
            delete req.body.sectionId;
            // return res.json(preferenceGroups);

            const serviceSections = await pspProfileService.findSectionWhere(
                {
                    id: { [Op.in]: preferenceGroups }
                }
            );
            const preferenceGroupsServices = serviceSections.map(section =>
                ({ serviceId: section.serviceId, sectionId: section.id })
            );

            let icon = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PREFERENCES);
                icon = uploadFile.filename;
            }
            const preferenceData = {
                ...req.body,
                ...(icon ? { icon } : {}),
            }
            await pspProfileService.createPreference(preferenceData, preferenceGroupsServices);
            req.flash('success', req.t("preference.created"))
            return res.redirect(route('admin.services.show', { id: serviceId }))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));

        }
    },
    editPreference: async (req, res, next) => {
        try {

            const serviceId = req.params.serviceId;
            const sectionId = req.params.sectionId;
            const section = await pspProfileService.findSectionByPk(sectionId);
            const preference = await pspProfileService.findPreferenceByPkWithSection(req.params.preferenceId);
            preference.section = section;
            const allOtherServicesSections = await pspProfileService.findAllOtherServiceSections(sectionId);

            // return res.json({ allOtherServicesSections, preference, section });
            if (!preference) {
                throw createError.NotFound(req.t("preference.not_found"))
            }
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/preference/edit.ejs`, {
                singular: 'Preference',
                preference,
                serviceId,
                allOtherServicesSections
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    updatePreference: async (req, res, next) => {
        try {
            const serviceId = req.params.serviceId;
            const sectionId = req.params.sectionId;

            const preferenceGroups = req.body.preferenceGroups || [];
            preferenceGroups.push(sectionId);
            delete req.body.preferenceGroups;
            delete req.body.sectionId;

            const serviceSections = await pspProfileService.findSectionWhere(
                {
                    id: { [Op.in]: preferenceGroups }
                }
            );
            const preferenceGroupsServices = serviceSections.map(section =>
                ({ serviceId: section.serviceId, sectionId: section.id })
            );

            let icon = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PREFERENCES);
                icon = uploadFile.filename;
            }
            const preferenceData = {
                ...req.body,
                ...(icon ? { icon } : {}),
            }

            await pspProfileService.updatePreferenceByPk(preferenceData, req.params.preferenceId, preferenceGroupsServices);

            // return res.json(preferenceGroupsServices);

            req.flash('success', req.t("preference.updated"))
            return res.redirect(route('admin.services.show', { id: serviceId }))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    destroyPreference: async (req, res, next) => {
        try {
            const serviceId = req.params.serviceId;
            const sectionId = req.params.sectionId;
            await pspProfileService.destroyPreference(req.params.preferenceId, sectionId, serviceId);
            const preference = await pspProfileService.findPreferenceByPkWithSection(req.params.preferenceId);
            if (!preference.sectionRecords || preference.sectionRecords.length == 0) {
                await pspProfileService.destroyPreference(req.params.preferenceId);
            }
            req.flash('success', req.t("preference.deleted"))
            return res.redirect(route('admin.services.show', { id: serviceId }))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    // end -- preference functions --

    // -- option functions --
    createOption: async (req, res, next) => {
        try {
            const serviceId = req.params.serviceId;
            const sectionId = req.params.sectionId;
            const preferenceId = req.params.preferenceId;
            const preference = await pspProfileService.findPreferenceByPk(req.params.preferenceId);
            if (!preference) {
                throw createError.NotFound(req.t("preference.not_found"))
            }
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/option/create.ejs`, {
                singular: 'Option',
                serviceId,
                sectionId,
                preferenceId,
                preference
            });
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    storeOption: async (req, res, next) => {
        try {
            const serviceId = req.params.serviceId;
            const sectionId = req.params.sectionId;
            const preferenceId = req.params.preferenceId;

            await pspProfileService.createOption({ ...req.body, preferenceId });
            req.flash('success', req.t("option.created"))
            return res.redirect(route('admin.services.show', { id: serviceId }))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));

        }
    },
    editOption: async (req, res, next) => {
        try {
            const serviceId = req.params.serviceId;
            const sectionId = req.params.sectionId;
            const preferenceId = req.params.preferenceId;
            const option = await pspProfileService.findOptionByPkWithQuestionSection(req.params.optionId);
            if (!option) {
                throw createError.NotFound(req.t("option.not_found"))
            }
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/option/edit.ejs`, {
                singular: 'Option',
                option,
                serviceId,
                sectionId,
                preferenceId
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    updateOption: async (req, res, next) => {
        try {
            const serviceId = req.params.serviceId;
            const sectionId = req.params.sectionId;
            const preferenceId = req.params.preferenceId;

            await pspProfileService.updateOptionByPk(req.body, req.params.optionId);
            req.flash('success', req.t("option.updated"))
            return res.redirect(route('admin.services.show', { id: serviceId }))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    
    destroyOption: async (req, res, next) => {
        try {
            const serviceId = req.params.serviceId;
            const sectionId = req.params.sectionId;
            const preferenceId = req.params.preferenceId;
            await pspProfileService.destroyOption(req.params.optionId);
            req.flash('success', req.t("option.deleted"))
            return res.redirect(route('admin.services.show', { id: serviceId }))
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    // end -- option functions --

}