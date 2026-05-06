const createError = require('http-errors')
const { adminHandle } = require('../../utils/ErrorHandler');
const { logger } = require('../../utils/winston');
const route = require('../../helpers/route');
const { adminResponse, contentResponse } = require('../../utils/response');
const RatingCriteriaService = require('../../services/admin/rating_criteria.service');
const storageHandler = require('../../lib/storage/index.storage');
const { GENERAL_ERROR } = require('../../constants/errors.constant');
const { STORAGE_FOLDERS } = require('../../constants/storage-folders.constant');
const Services = require('../../services/admin/service.admin.service');
const { Op } = require('sequelize');

const MODEL_NAME = 'admin/rating_criteria';
const TITLE = 'Rating Criteria'

module.exports = {
    index: async (req, res, next) => {
        try {
            const ratings = await RatingCriteriaService.findAllRatingCriteria();
            // return res.json({ ratings });
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`,
                {
                    title: 'Rating Criteria',
                    subtitle: 'Rating Criteria',
                    plural: 'Rating Criteria',
                    singular: 'Rating Criteria',
                    ratings
                }
            );
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.rating.criteria.index'));
        }
    },
    async create(req, res, next) {
        const services = await Services.findAllServices();
        try {
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/create.ejs`, {
                title: TITLE,
                subtitle: 'Rating Criteria',
                plural: 'Rating Criteria',
                singular: 'Rating Criteria',
                services
            });
        }
        catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.rating.criteria.index'));
        }
    },
    store: async (req, res, next) => {
        try {
            // return res.json(req.body);         
            let icon = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.RATING_CRITERIA);
                icon = uploadFile.filename;
            }

            const ratingcriteriaData = {
                ...req.body,
                ...(icon ? { icon } : {}),
            };
            const ratingcriteria = await RatingCriteriaService.store(ratingcriteriaData);

            req.flash('success', req.t("rating.criteria.created"));
            return res.redirect(route('admin.rating.criteria.index'));

        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.rating.criteria.index'));
        }
    },
    async edit(req, res, next) {
        try {
            const rating_criteria = await RatingCriteriaService.findByPk(req.params.ratingCriteriaId);
            const services = await Services.findAllServices();
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
                title: TITLE,
                singular: 'Rating Criteria',
                rating_criteria,
                services
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.rates.criteria.index'));
        }
    },
    async update(req, res, next) {
        try {
            // return res.json(req.body);
            const ratingcriteria = await RatingCriteriaService.findByPk(req.params.ratingCriteriaId);
            if (!ratingcriteria) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'additional Rate not found');

            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.RATING_CRITERIA);
                req.body.icon = uploadFile.filename;
            }

            ratingcriteria.update(req.body);
            // return res.json(additional);
            req.flash('success', req.t("rating.criteria.updated"));

            return res.redirect(route('admin.rating.criteria.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.rating.criteria.index'));
        }
    },
    async destroy(req, res, next) {
        try {
            const ratingcriteria = await RatingCriteriaService.findByPk(req.params.ratingCriteriaId);
            if (!ratingcriteria) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'additional Rate not found');
            await ratingcriteria.destroy();

            // return res.json(ratingcriteria);
            req.flash('success', req.t('rating.criteria.deleted'));

            return res.redirect(route('admin.rates.criteria.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.rates.criteria.index'));
        }
    },
}   