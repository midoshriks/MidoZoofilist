const createError = require('http-errors')
const { adminHandle } = require('../../utils/ErrorHandler');
const { logger } = require('../../utils/winston');
const route = require('../../helpers/route');
const { sequelize } = require('../../models');
const { adminResponse, contentResponse } = require('../../utils/response');

const { signJwt } = require('../../utils/jwt.utils');
// MS
const vaccinesService = require('../../services/admin/vaccine.admin.service');
const petTypeService = require('../../services/pet/type.service');
const { GENERAL_ERROR } = require('../../constants/errors.constant');
const { STORAGE_FOLDERS } = require('../../constants/storage-folders.constant');
const storageHandler = require('../../lib/storage/index.storage');


// const { sendEmail } = require('../../services/email.service');
// const { show, edit } = require('./pet/section.admin.controller');
const { json } = require('sequelize');

const MODEL_NAME = 'admin/vaccines';
const TITLE = 'Profile Builder'

module.exports = {
    // index fn
    index: async (req, res, next) => {
        try {

            const vaccines = await vaccinesService.findAllVaccines();
            // return res.json({ vaccines });
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`,
                {
                    title: 'Vaccines',
                    subtitle: 'Vaccines',
                    plural: 'Vaccines',
                    singular: 'Vaccine',
                    vaccines
                }
            );
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },
    create: async (req, res, next) => {
        try {
            const types = await petTypeService.findAllePetTypes();
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/create.ejs`, {
                singular: 'Vaccine',
                types
            });
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.vaccines.index', null, true));
        }
    },

    store: async (req, res, next) => {
        try {
            console.log("BODY:", req.body); // 👈 هنا
            const isOther = req.body.isOther == 1;
            if (isOther) {
                const checkIsOther = await vaccinesService.findOne({ isOther: 1 });
                if (checkIsOther && !req.body.confirm) {
                    return res.json({
                        confirm: true,
                        data: req.body,
                        method: 'post',
                        message: "There is already a vaccine marked as \"Other\". Are you sure you want to set this one as \"Other\" and unset the previous one?",
                        url: route('admin.vaccines.store')
                    });
                }
                if (checkIsOther) {
                    await checkIsOther.update({ isOther: 0 });
                }
            }


            const vaccineData = { ...req.body };
            const vaccine = await vaccinesService.store(vaccineData);

            let petTypes = req.body.petTypes || [];
            if (!Array.isArray(petTypes)) petTypes = [petTypes];
            petTypes = petTypes.map(pt => Number(pt)).filter(id => !isNaN(id));

            await vaccine.setPetTypes(petTypes);

            req.flash('success', req.t("vaccine.created"));
            if (req.body.confirm) {
                return res.redirect(route('admin.vaccines.index'));
            } else {
                return res.json({
                    redirectUrl: route('admin.vaccines.index')
                });
            }
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.vaccines.index'));
        }
    },

    async edit(req, res, next) {
        try {
            const vaccine = await vaccinesService.findByPk(req.params.vaccineId);
            const types = await petTypeService.findAllePetTypes();
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
                singular: 'Vaccine',
                vaccine, // بدل section
                types
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.vaccines.index', null, true));
        }
    },


    async update(req, res, next) {
        try {
            const vaccine = await vaccinesService.findByPk(req.params.vaccineId);
            if (!vaccine) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'vaccine not found');
            const isOther = req.body.isOther == 1;
            if (isOther) {
                const checkIsOther = await vaccinesService.findOne({ isOther: 1 });
                if (checkIsOther && !req.body.confirm && checkIsOther.id !== vaccine.id) {
                    return res.json({
                        confirm: true,
                        data: req.body,
                        method: 'post',
                        message: "There is already a vaccine marked as \"Other\". Are you sure you want to set this one as \"Other\" and unset the previous one?",
                        url: route('admin.vaccines.update', { id: req.params.vaccineId, _method: 'put' })
                    });
                }
                if (checkIsOther) {
                    await checkIsOther.update({ isOther: 0 });
                }
            }

            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PET.VACCINES);
                req.body.icon = uploadFile.filename;
                // return res.send(uploadFile);
            }
            await vaccine.update(req.body);

            let petTypes = req.body.petTypes || [];
            if (!Array.isArray(petTypes)) petTypes = [petTypes];
            petTypes = petTypes.map(pt => Number(pt)).filter(id => !isNaN(id));
            await vaccine.setPetTypes(petTypes);

            req.flash('success', req.t("vaccine.updated"));
            if (req.body.confirm) {
                return res.redirect(route('admin.vaccines.index'));
            } else {
                return res.json({
                    redirectUrl: route('admin.vaccines.index')
                });
            }
        } catch (error) {
            console.error("Transaction rolled back due to error:", error);
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.vaccines.index'));
        }
    },

    destroy: async (req, res, next) => {
        try {
            const vaccine = await vaccinesService.findByPk(req.params.vaccineId);
            if (!vaccine) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'vaccine not found');
            await vaccinesService.destroy(vaccine.id);
            req.flash('success', req.t("vaccine.deleted"));
            return res.redirect(route('admin.vaccines.index'));
        } catch (error) {
            logger.error(error);
            return adminHandle(res, error);
        }
    },

}   