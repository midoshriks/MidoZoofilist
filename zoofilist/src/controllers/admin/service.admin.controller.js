const createError = require('http-errors')
const { adminHandle } = require('../../utils/ErrorHandler');
const { logger } = require('../../utils/winston');
const route = require('../../helpers/route');
const { adminResponse, contentResponse } = require('../../utils/response');
// MS
const serviceAdminService = require('../../services/admin/service.admin.service');
const services_time_slots_Model = require('../../../src/services/crud.service')('ServicesTimeSlot');
const serviceTimeSlotsAdminService = require('../../services/admin/serviceTimeSlots.admin.service');
const additionalRateServiceAdminService = require('../../services/admin/services/additional_rate_service.service');

const criteriaService = require('../../services/admin/services/criteria.service');
const additionalRateModel = require('../../services/crud.service')('AdditionalRate');

const storageHandler = require('../../lib/storage/index.storage');
const { STORAGE_FOLDERS } = require('../../constants/storage-folders.constant');


const { Op } = require('sequelize');
const { GENERAL_ERROR } = require('../../constants/errors.constant');


const MODEL_NAME = 'admin/services';
const TITLE = 'Services'


const format12Hour = (minutes) => {
    if (minutes === null) return '';
    let h = Math.floor(minutes / 60);
    let m = minutes % 60;
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    if (h === 0) h = 12;
    const hh = h.toString().padStart(2, '0');
    const mm = m.toString().padStart(2, '0');
    return `${hh}:${mm}${ampm}`;
};

module.exports = {
    index: async (req, res, next) => {
        try {
            const services = await serviceAdminService.findAllServices();
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`, {
                title: TITLE,
                subtitle: 'Services',
                plural: 'Services',
                singular: 'Service',
                services,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },
    create: async (req, res, next) => {
        try {
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/create.ejs`, {
                singular: 'Service',
            });
        } catch (error) {
            next(adminHandle(req, error, "AdminError", 'admin.services.index', null, true));
        }
    },
    show: async (req, res, next) => {
        try {
            const service = await serviceAdminService.findByPk(req.params.serviceId);
            // throw createError(GENERAL_ERROR.NOT_FOUND.code, 'service not found');
            if (!service) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'service not found');

            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/show.ejs`, {
                singular: 'Service',
                service,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.services.index', null, true));
        }
    },
    store: async (req, res, next) => {
        try {
            let icon = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.SERVICES);
                icon = uploadFile.filename;
            }

            const ServiceData = {
                ...req.body,
                ...(icon ? { icon } : {}),
            };

            const service = await serviceAdminService.store(ServiceData);

            req.flash('success', req.t("service.created"))
            return res.redirect(route('admin.services.index'))
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.services.index'));
        }
    },
    async edit(req, res, next) {
        try {
            const service = await serviceAdminService.findByPk(req.params.serviceId);
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
                singular: 'Service',
                service,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.services.index', null, true));
        }
    },
    async update(req, res, next) {
        try {
            // return res.json(req.body);
            const service = await serviceAdminService.findByPk(req.params.serviceId);
            if (!service) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'service not found');

            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.SERVICES);
                req.body.icon = uploadFile.filename;
            }

            await service.update(req.body);

            req.flash('success', req.t("service.updated"));
            return res.redirect(route('admin.services.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.services.index'));
        }
    },
    destroy: async (req, res, next) => {
        try {
            const services = await serviceAdminService.findByPk(req.params.serviceId);
            if (!services) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'service not found');
            // return res.json(services.id);
            req.flash('success', req.t("service.deleted"));
            await serviceAdminService.destroy(services.id);
            return res.redirect(route('admin.services.index'));
        } catch (error) {
            logger.error(error);
            return adminHandle(res, error);
        }
    },
    // Criteria Functions
    createCriterion: async (req, res, next) => {
        try {
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/criteria/create.ejs`, {
                singular: 'Criterion',
                serviceId: req.params.serviceId,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },

    storeCriterion: async (req, res, next) => {
        try {
            const criterionData = {
                serviceId: req.params.serviceId,
                ...req.body
            };
            await criteriaService.store(criterionData);

            req.flash('success', req.t("criterion.created"));
            return res.redirect(route('admin.services.show', { id: req.params.serviceId }));
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    editCriterion: async (req, res, next) => {
        try {
            const criterionData = await criteriaService.findByPk(req.params.criterionId);
            const { service, ...criterion } = criterionData.toJSON();
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/criteria/edit.ejs`, {
                singular: 'Criterion',
                service,
                criteria: criterion,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    updateCriterion: async (req, res, next) => {
        try {
            await criteriaService.update(req.body, { id: req.params.criterionId });

            req.flash('success', req.t("criterion.updated"));
            return res.redirect(route('admin.services.show', { id: req.params.serviceId }));
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },
    deleteCriterion: async (req, res, next) => {
        try {
            await criteriaService.destroy({ id: req.params.criterionId });

            req.flash('success', req.t("criterion.deleted"));
            return res.redirect(route('admin.services.show', { id: req.params.serviceId }));
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", null, route('admin.services.show', { id: req.params.serviceId })));
        }
    },

    // slots functions
    showSlots: async (req, res, next) => {
        try {
            const serviceSlots = await serviceAdminService.findServiceWithTimeSlots({ id: req.params.serviceId });
            const { timeSlots: slots, ...service } = serviceSlots.toJSON();

            if (!service) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'service not found');
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/slots/index.ejs`,
                {
                    title: `Time slots`,
                    subtitle: `Time slots of  ${service.title}`,
                    plural: 'Time slots',
                    singular: 'Time slot',
                    service,
                    slots,
                }
            );
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.services.index'));
        }
    },
    createSlot: async (req, res, next) => {
        try {
            const service = await serviceAdminService.findByPk(req.params.serviceId);
            if (!service) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'service not found');
            console.log("Opening createSlots for serviceId:", req.params.serviceId);

            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/slots/create.ejs`, {
                singular: 'Slot',
                service,
                // slot,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.services.slots.index'));
        }
    },
    storeSlot: async (req, res, next) => {
        try {
            const convertTimeToMinutes = (timeString) => {
                if (!timeString) return null;
                const [hours, minutes] = timeString.split(":").map(Number);
                return (hours * 60) + minutes;
            };

            const startMinutes = convertTimeToMinutes(req.body.startMinutes);
            const endMinutes = convertTimeToMinutes(req.body.endMinutes);

            const SlotsData = {
                serviceId: req.params.serviceId,
                startMinutes,
                endMinutes,
                isActive: req.body.isActive ?? 1,
                slotTitle: `${format12Hour(startMinutes)} - ${format12Hour(endMinutes)}`
            };

            // حفظ البيانات
            await serviceTimeSlotsAdminService.store(SlotsData);

            req.flash('success', req.t("slots.created"));
            return res.redirect(`/admin/services/${req.params.serviceId}`);
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.services.slots.index'));
        }
    },
    editSlot: async (req, res, next) => {
        try {
            const slotData = await serviceTimeSlotsAdminService.findByPk(req.params.slotId);
            const { service, ...slot } = slotData.toJSON();
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/slots/edit.ejs`, {
                singular: 'Slot',
                service,
                slot,
            });
        } catch (error) {
            logger.error(error);
            return res.redirect(`/admin/services/${req.params.serviceId}`);
        }
    },
    updateSlot: async (req, res, next) => {
        try {
            const serviceId = req.params.serviceId;
            const convertTimeToMinutes = (timeString) => {
                if (!timeString) return null;
                const [hours, minutes] = timeString.split(":").map(Number);
                return (hours * 60) + minutes;
            };

            const startMinutes = convertTimeToMinutes(req.body.startMinutes);
            const endMinutes = convertTimeToMinutes(req.body.endMinutes);

            const updateData = {
                startMinutes,
                endMinutes,
                isActive: req.body.isActive ?? 1,
                slotTitle: `${format12Hour(startMinutes)} - ${format12Hour(endMinutes)}`
            };
            // return res.json(updateData);
            await serviceTimeSlotsAdminService.update(updateData, { id: req.params.slotId });

            req.flash('success', req.t("slots.updated"));
            return res.redirect(`/admin/services/${serviceId}`);
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.services.slots.index'));
        }
    },
    deleteSlot: async (req, res, next) => {
        try {
            await serviceTimeSlotsAdminService.destroy({ id: req.params.slotId });
            req.flash('success', 'Slot deleted successfully');
            return res.redirect(`/admin/services/${req.params.serviceId}`);
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.services.slots.index'));
        }
    },

    // additional Rates functions
    showAdditionalRates: async (req, res, next) => {
        try {
            const serviceAdditionalRates = await serviceAdminService.findServiceWithAdditionalRates({ id: req.params.serviceId });
            const { additionalRateServices, ...service } = serviceAdditionalRates.toJSON();


            if (!service) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'service not found');
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/additional_rates/index.ejs`,
                {
                    title: `additional Rates`,
                    subtitle: `additional Rates of  ${service.title}`,
                    plural: 'additional Rates',
                    singular: 'additional Rate',
                    service,
                    // additionalRates,
                    additionalRates: additionalRateServices,
                }
            );
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.services.index'));
        }
    },
    createAdditionalRate: async (req, res, next) => {
        try {
            const service = await serviceAdminService.findByPk(req.params.serviceId);
            if (!service) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'service not found');
            const serviceAdditionalRateIds = service?.additionalRateServices?.map(s => s.additionalRateId) || [];
            const additionalRates = await additionalRateModel.findAll(
                null, null, null, {
                    id: { [Op.notIn]: serviceAdditionalRateIds }
                }
            );
            // return res.json({additionalRates, serviceAdditionalRateIds});
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/additional_rates/create.ejs`, {
                singular: 'additionalRate',
                service,
                additionalRates,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.services.index'));
        }
    },
    storeAdditionalRate: async (req, res, next) => {
        try {
            const additionalRateServiceData = {
                serviceId: req.body.serviceId || req.params.serviceId,
                additionalRateId: req.body.additionalRateId,
                subtitle: req.body?.subtitle,
                description: req.body?.description,
                defaultValue: req.body?.defaultValue,
            };

            await additionalRateServiceAdminService.store(additionalRateServiceData);
            // return res.json(req.body);

            req.flash('success', req.t("AdditionalRate.created"));
            return res.redirect(`/admin/services/${req.params.serviceId}`);


        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.services.index'));
        }
    },
    editAdditionalRate: async (req, res, next) => {
        try {
            const additionalRateService = await additionalRateServiceAdminService.findById(
                req.params.additionalRateId
            );

            if (!additionalRateService)
                throw createError(404, 'Additional Rate not found');

            const service = await serviceAdminService.findByPk(req.params.serviceId);
            const serviceAdditionalRateIds = service?.additionalRateServices?.filter(s => s.id !== additionalRateService.id).map((s) => s.additionalRateId) || [];
            // return res.json({additionalRateService, service: serviceAdditionalRateIds});
            
            const additionalRates = await additionalRateModel.findAll(
                null, null, null, {
                    id: { [Op.notIn]: serviceAdditionalRateIds }
                }
            );

            return contentResponse(
                req,
                res,
                200,
                `../views/${MODEL_NAME}/additional_rates/edit.ejs`,
                {
                    singular: 'additionalRate',
                    service,
                    additionalRates,
                    additionalRateService
                }
            );
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.services.index'));
        }
    },
    updateAdditionalRate: async (req, res, next) => {
        try {

            const updateData = {
                additionalRateId: req.body.additionalRateId,
                subtitle: req.body?.subtitle,
                description: req.body?.description,
                defaultValue: req.body?.defaultValue,
            };

            await additionalRateServiceAdminService.update(
                req.params.additionalRateId,
                updateData
            );

            req.flash('success', req.t("AdditionalRate.updated"));
            return res.redirect(`/admin/services/${req.params.serviceId}`);

        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.services.index'));
        }
    },
    deleteAdditionalRate: async (req, res, next) => {
        try {
            await additionalRateServiceAdminService.destroy(req.params.additionalRateId);
            req.flash('success', 'Additional Rate deleted successfully');
            return res.redirect(`/admin/services/${req.params.serviceId}`);
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.services.index'));
        }
    },
}   