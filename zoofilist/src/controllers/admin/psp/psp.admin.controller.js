const createError = require('http-errors');
const { adminHandle } = require('../../../utils/ErrorHandler');
const { logger } = require('../../../utils/winston');
const route = require('../../../helpers/route');
const { adminResponse, contentResponse } = require('../../../utils/response');
const PspService = require('../../../services/psp/psp.service');
const { STORAGE_FOLDERS } = require('../../../constants/storage-folders.constant');
const storageHandler = require('../../../lib/storage/index.storage');
const { buildPaginationOptions } = require('../../../helpers/db.helper');

const MODEL_NAME = 'admin/psp/statistics';
const TITLE = 'Pet caregivers';


const profileProgress = (psp) => {
    let progress = 0;

    if (psp.isBasicInfoComplete || psp?.user?.accountStatus === 'verified') progress += 20;
    if (psp.setDefaultAddress) progress += 20;
    if (psp.backgroundCheckStatus == 'clear') progress += 20;
    if (psp.preferencesStatus == 'completed') progress += 20;
    if (psp.quizStatus == 'pass') progress += 20;

    return progress;
};

module.exports = {
    async index(req, res, next) {
        try {
            const filters = {
                country: req.query.country || '',
                fromDate: req.query.fromDate || '',
                toDate: req.query.toDate || '',
                isTest: req.query.isTest || '',
            };

            // return res.json({ filters, pagination });

            const allProfilesCount = await PspService.countAllProfiles(filters);
            const summary = await PspService.getSummary(); // ✅ أضف هنا
            // return res.json(allProfilesCount);


            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`, {
                title: TITLE,
                subtitle: 'Pet caregivers',
                plural: 'PspCaregivers',
                singular: 'PspCaregivers',
                totalCount: allProfilesCount,
                summary,
                filters,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, 'AdminError', 'admin.dashboard.index'));
        }
    },
    async list(req, res, next) {
        try {
            const draw = Number(req.query.draw || 1);
            const filters = {
                country: req.query.country || '',
                fromDate: req.query.fromDate || '',
                toDate: req.query.toDate || '',
                search: req.query?.search?.value || '',
                isTest: req.query.isTest ?? '',
            };

            const offset = Number(req.query?.start || 0);
            const limit = Number(req.query?.length || 10);



            const pagination = {
                draw,
                offset,
                limit
            };

            const result = await PspService.findAllProfiles(filters, { ...pagination });
            // return res.json(result);
            return res.json({
                draw: pagination.draw, // Use page number as draw for DataTables
                recordsTotal: result.count,
                recordsFiltered: result.count,
                data: result.rows.map(psp => ({
                    id: psp.id,
                    fullName: `${psp.firstName || '-'} ${psp.lastName || ''}`,
                    createdAt: psp.createdAt
                        ? new Date(psp.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                        })
                        : '-',

                    backgroundCheckStatus: psp.backgroundCheckStatus || 'N/A',
                    preferencesStatus: psp.preferencesStatus || 'N/A',
                    quizStatus: psp.quizStatus || 'N/A',
                    setDefaultAddress: psp.setDefaultAddress,
                    isBasicInfoComplete: psp.isBasicInfoComplete || psp?.user?.accountStatus === 'verified' ? 1 : 0,

                    profileProgress: profileProgress(psp),
                    completeAt: psp.completeAt
                        ? new Date(psp.completeAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                        })
                        : '-',

                    status: psp.status || 'N/A',
                    accountStatus: psp.accountStatus || 'N/A',

                    overAllRating: psp.overAllRating || 0,
                    overAllRatingCount: psp.overAllRatingCount || 0,
                    ratingAverage: Math.round(psp.overAllRating / (psp.overAllRatingCount || 1)),

                    mainImage: psp.searchable?.mainImageUrl || '',
                    // mainImage: psp?.icon || psp.mainImage?.imageUrl || '',


                    // user account details
                    email: psp.user?.email || '-', // (you don’t have user here yet)
                    phoneNumber: psp.user?.phoneNumber || '-',
                    isEmailVerified: psp.user?.isEmailVerified,
                    isPhoneVerified: psp.user?.isPhoneVerified,


                    actions: `<a href="/admin/psp/${psp.id}" class="btn btn-primary btn-sm">View</a>`,
                    isTest: psp.isTest || false
                }))
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, 'AdminError', 'admin.dashboard.index'));
        }
    },

    // async show(req, res, next) {
    //     try {
    //         const psp = await PspService.findPspById(req.params.pspId);
    //         // return res.json(psp);

    //         return adminResponse(req, res, 200, `../views/${MODEL_NAME}/show.ejs`, {
    //             title: TITLE,
    //             psp,
    //         });
    //     } catch (error) {
    //         logger.error(error);
    //         next(adminHandle(req, error, 'AdminError', 'admin.dashboard.index'));
    //     }
    // },

    // New show method with updated view
    async show(req, res, next) {
        try {
            const psp = await PspService.findPspById(req.params.pspId);
            // return res.json(psp);

            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/newshow.ejs`, {
                title: TITLE,
                psp,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, 'AdminError', 'admin.dashboard.index'));
        }
    },

    // Toggle isTest
    toggleTest: async (req, res, next) => {
        try {
            const psp = await PspService.findPspById(req.params.id);
            if (!psp) throw createError.NotFound('PSP not found');

            await psp.update({ isTest: !psp.isTest });

            return res.json({ success: true, isTest: psp.isTest });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, 'AdminError', 'admin.dashboard.index'));
        }
    }

};