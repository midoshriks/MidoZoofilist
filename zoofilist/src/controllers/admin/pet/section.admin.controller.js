// ex:serviceName profileBuilderPSPService
// ex:servicePath  profile_builder_psp

const createError = require('http-errors')
const { adminHandle } = require('../../../utils/ErrorHandler');
const { logger } = require('../../../utils/winston');
const route = require('../../../helpers/route');
const { sequelize } = require('../../../models');
const { adminResponse, contentResponse } = require('../../../utils/response');
const petProfileSectionService = require('../../../services/pet/section.service');
const petTypeService = require('../../../services/pet/type.service');
const petService = require('../../../services/pet/pet.service');
const storageHandler = require('../../../lib/storage/index.storage');
const { STORAGE_FOLDERS } = require('../../../constants/storage-folders.constant');
const { GENERAL_ERROR } = require('../../../constants/errors.constant');


const MODEL_NAME = 'pet/sections';
const TITLE = 'Profile Sections';


module.exports = {
    async index(req, res, next) {
        try {
            const sections = await petProfileSectionService.findAllSections();
            return adminResponse(req, res, 200, `../views/admin/${MODEL_NAME}/index.ejs`,
                {
                    title: TITLE,
                    subtitle: 'Pet Profile Sections',
                    plural: 'Sections',
                    singular: 'Section',
                    sections
                }
            );
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },

    async create(req, res, next) {
        try {
            const types = await petTypeService.findAllePetTypes();
            return contentResponse(req, res, 200, `../views/admin/${MODEL_NAME}/create.ejs`, {
                singular: 'Section',
                types
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.sections.index'));
        }
    },
    async store(req, res, next) {
        try {
            let icon = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PET.PROFILE_BUILDER.SECTIONS);
                icon = uploadFile.filename;
            }
            const newSection = {
                ...req.body,
                ...(icon ? { icon } : {}),
            };
            const section = await petProfileSectionService.store(newSection);
            if (!section) throw createError(GENERAL_ERROR.SOMETHING_WENT_WRONG_CODE.code, 'Failed to create');
            section.setPetTypes(req.body.petTypes || []);
            req.flash('success', req.t("section.created"))
            return res.redirect(route('admin.pets.sections.index'))
        } catch (error) {
            logger.error(error);
            return adminHandle(res, error);
        }
    },
    async edit(req, res, next) {
        try {
            const section = await petProfileSectionService.findByPk(req.params.sectionId);
            if (!section) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'section not found');
            const types = await petTypeService.findAllePetTypes();
            return contentResponse(req, res, 200, `../views/admin/${MODEL_NAME}/edit.ejs`, {
                singular: 'Section',
                section,
                types
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.sections.index'));
        }
    },
    async update(req, res, next) {
        try {
            // return res.send(req.file);
            const section = await petProfileSectionService.findByPk(req.params.sectionId);
            if (!section) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'section not found');
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PET.PROFILE_BUILDER.SECTIONS);
                req.body.icon = uploadFile.filename;
                // return res.send(uploadFile);
            }
            // Save the section
            await section.update(req.body);
            // Update the section with the new data
            section.setPetTypes(req.body.petTypes || []);
            if (section.isActive) {
                const countMandators = await section.countInformations({
                    where: {
                        isMandatory: true
                    }
                })
                if (countMandators > 0) {
                    petService.update({
                        profileStatus: 'incomplete',
                    }, {});
                } else {
                    petService.update({
                        profileStatus: 'missing_optional_data',
                    }, {});
                }
            }
            req.flash('success', req.t("section.updated"));
            return res.redirect(route('admin.pets.sections.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.sections.index'));
        }
    },
    show: async (req, res, next) => {
        try {
            const petTypeId = req.query.petType || null;
            const section = await petProfileSectionService.findSectionInformationOptions(req.params.sectionId, petTypeId);
            if (!section) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'section not found');
            return adminResponse(req, res, 200, `../views/admin/${MODEL_NAME}/show.ejs`,
                {
                    title: 'Section Information',
                    subtitle: `Information of the ${section.title} section`,
                    plural: 'Information',
                    singular: 'an Information',
                    section,
                }
            );
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.sections.index'));
        }
    },
    destroy: async (req, res, next) => {
        try {
            const section = await petProfileSectionService.findByPk(req.params.sectionId);
            if (!section) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'section not found');
            await petProfileSectionService.destroy(section.id);
            req.flash('success', req.t("section.deleted"));
            return res.redirect(route('admin.pets.sections.index'));
        } catch (error) {
            logger.error(error);
            return adminHandle(res, error);
        }
    },
    // info functions
    createInfo: async (req, res, next) => {
        try {
            const section = await petProfileSectionService.findByPk(req.params.sectionId);
            if (!section) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'section not found');
            const types = await petTypeService.findAllePetTypes();
            return contentResponse(req, res, 200, `../views/admin/${MODEL_NAME}/info/create.ejs`, {
                singular: 'Information',
                section,
                types
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.sections.index'));
        }
    },
    storeInfo: async (req, res, next) => {
        try {
            let icon = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PET.PROFILE_BUILDER.INFO);
                icon = uploadFile.filename;
            }
            const newSectionInfo = {
                ...req.body,
                ...(icon ? { icon } : {}),
            };
            const section = await petProfileSectionService.findByPk(req.body.sectionId);

            if (req.body.isMandatory == 'on') {
                petProfileSectionService.updatePetSectionByPk({
                    sectionStatus: 'incomplete',
                }, req.body.sectionId);
                if (section.isActive) {
                    petService.update({
                        profileStatus: 'incomplete',
                    }, {});
                }
            }
            const sectionInfo = await petProfileSectionService.storeInfo(newSectionInfo);
            if (!sectionInfo) throw createError(GENERAL_ERROR.SOMETHING_WENT_WRONG_CODE.code, 'Failed to create');
            req.flash('success', req.t("info.created"))
            return res.redirect(route('admin.pets.sections.show', { id: sectionInfo.sectionId }));
        } catch (error) {
            logger.error(error);
            return adminHandle(res, error);
        }
    },
    editInfo: async (req, res, next) => {
        try {
            const types = await petTypeService.findAllePetTypes();
            const information = await petProfileSectionService.findInfoByPk(req.params.infoId);
            if (!information) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'Information not found');
            // return res.send(information);
            return contentResponse(req, res, 200, `../views/admin/${MODEL_NAME}/info/edit.ejs`, {
                singular: 'Information',
                information,
                types
            });
        } catch (error) {
            logger.error(error);
            return res.redirect(route('admin.pets.sections.show', { id: req.params.sectionId }));

        }
    },
    updateInfo: async (req, res, next) => {
        try {
            const information = await petProfileSectionService.findInfoByPk(req.params.infoId);
            // return res.send(information);
            if (!information) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'Information not found');
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PET.PROFILE_BUILDER.INFO);
                req.body.icon = uploadFile.filename;
                // return res.send(uploadFile);
            }
            // Save the section
            const isMandatory = information.isMandatory;
            req.body.isMandatory = req.body.isMandatory == 'on' ? 1 : 0
            req.body.hasOptions = req.body.hasOptions == 'on' ? 1 : 0
            req.body.isSingleSelection = req.body.isSingleSelection == 'on' ? 1 : 0
            await information.update(req.body);
            if (req.body.isMandatory == 1 && isMandatory == 0) {
                petProfileSectionService.updatePetSectionByPk({
                    sectionStatus: 'incomplete',
                }, information.sectionId);
                if (information.section.isActive) {
                    petService.update({
                        profileStatus: 'incomplete',
                    }, {});
                }
            }
            // Update the section with the new data
            req.flash('success', req.t("info.updated"));
            return res.redirect(route('admin.pets.sections.show', { id: information.sectionId }));
        } catch (error) {
            logger.error(error);
            return res.redirect(route('admin.pets.sections.show', { id: req.params.sectionId }));
        }
    },
    destroyInfo: async (req, res, next) => {
        try {
            const information = await petProfileSectionService.findInfoByPk(req.params.infoId);
            if (!information) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'information not found');
            await petProfileSectionService.destroyInfo(information.id);
            req.flash('success', req.t("info.deleted"));
            return res.redirect(route('admin.pets.sections.show', { id: information.sectionId }));
        } catch (error) {
            logger.error(error);
            return adminHandle(res, error);
        }
    },
    // option functions
    createOption: async (req, res, next) => {
        try {
            const information = await petProfileSectionService.findInfoByPk(req.params.infoId);
            if (!information) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'information not found');
            return contentResponse(req, res, 200, `../views/admin/${MODEL_NAME}/options/create.ejs`, {
                singular: 'Option',
                information,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.sections.index'));
        }
    },
    storeOption: async (req, res, next) => {
        try {
            let icon = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PET.PROFILE_BUILDER.OPTIONS);
                icon = uploadFile.filename;
            }
            const newOption = {
                ...req.body,
                ...(icon ? { icon } : {}),
            };
            const option = await petProfileSectionService.storeOption(newOption);
            if (!option) throw createError(GENERAL_ERROR.SOMETHING_WENT_WRONG_CODE.code, 'Failed to create');
            req.flash('success', req.t("option.created"))
            return res.redirect(route('admin.pets.sections.show', { id: req.params.sectionId }));
        } catch (error) {
            logger.error(error);
            return res.redirect(route('admin.pets.sections.show', { id: req.params.sectionId }));
        }
    },
    editOption: async (req, res, next) => {
        try {
            const option = await petProfileSectionService.findOptionByPk(req.params.optId);
            if (!option) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'Option not found');
            return contentResponse(req, res, 200, `../views/admin/${MODEL_NAME}/options/edit.ejs`, {
                singular: 'Option',
                option,
            });
        } catch (error) {
            logger.error(error);
            return res.redirect(route('admin.pets.sections.show', { id: req.params.sectionId }));

        }
    },
    updateOption: async (req, res, next) => {
        try {
            const option = await petProfileSectionService.findOptionByPk(req.params.optId);
            if (!option) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'Option not found');
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PET.PROFILE_BUILDER.OPTIONS);
                req.body.icon = uploadFile.filename;
                // return res.send(uploadFile);
            }
            // Save the section
            req.body.isNeedDescription = req.body.isNeedDescription == 'on' ? 1 : 0
            await option.update(req.body);

            // Update the section with the new data
            req.flash('success', req.t("option.updated"));
            return res.redirect(route('admin.pets.sections.show', { id: option.information.sectionId }));
        } catch (error) {
            logger.error(error);
            return res.redirect(route('admin.pets.sections.show', { id: req.params.sectionId }));
        }
    },
    destroyOption: async (req, res, next) => {
        try {
            const option = await petProfileSectionService.findOptionByPk(req.params.optId);
            if (!option) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'Option not found');
            await petProfileSectionService.destroyOption(option.id);
            req.flash('success', req.t("option.deleted"));
            return res.redirect(route('admin.pets.sections.show', { id: option.information.sectionId }));
        } catch (error) {
            logger.error(error);
            return adminHandle(res, error);
        }
    },
}