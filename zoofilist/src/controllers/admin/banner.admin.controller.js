const createError = require('http-errors')
const { adminHandle } = require('../../utils/ErrorHandler');
const { logger } = require('../../utils/winston');
const route = require('../../helpers/route');
const { adminResponse, contentResponse } = require('../../utils/response');
// MS
const bannerService = require('../../services/admin/banner.admin.service');
// const zipCodeService = require('../../services/admin/banner.admin.service');
const zipCodeModel = require('../../../src/services/crud.service')('ZipCode');
const { PET_OWNER_DEEP_LINKS, PSP_DEEP_LINKS, BOTH_DEEP_LINKS } = require('../../constants/deep-links.constant');
const { PO_DISPLAY_SCREENS, PSP_DISPLAY_SCREENS, BOTH_DISPLAY_SCREENS } = require('../../constants/display-screen.constant');

const storageHandler = require('../../lib/storage/index.storage');
const { STORAGE_FOLDERS } = require('../../constants/storage-folders.constant');
const { BANNER_EXTENSIONS } = require('../../constants/image-extensions');
const path = require('path');



const { Sequelize } = require('sequelize');
const { json } = require('stream/consumers');

const MODEL_NAME = 'admin/banners';
const TITLE = 'Profile Builder'

module.exports = {
    index: async (req, res, next) => {
        try {
            const banners = await bannerService.findAllBanners();
            // const zipCodes = await zipCodeModel.findAll();
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`,
                {
                    title: 'Banners',
                    subtitle: 'Banners',
                    plural: 'Banners',
                    singular: 'Banner',
                    banners
                }
            );
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },
    create: async (req, res, next) => {
        try {
            const attributes = [[Sequelize.fn('DISTINCT', Sequelize.col('zipCode')), 'zipCode']];
            const zipCodes = await zipCodeModel.findAll(null, null, null, null, attributes);

            // Combine all deep links into one array for the select
            const deepLinksPetOwner = Object.entries(PET_OWNER_DEEP_LINKS).map(([key, value]) => ({
                key,
                ...value
            }));

            const deepLinksPSP = Object.entries(PSP_DEEP_LINKS).map(([key, value]) => ({
                key,
                ...value
            }));

            const deepLinksBoth = Object.entries(BOTH_DEEP_LINKS).map(([key, value]) => ({
                key,
                ...value
            }));


            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/create.ejs`, {
                singular: 'Banner',
                zipCodes,
                deepLinksPetOwner,
                deepLinksPSP,
                deepLinksBoth,
                poDisplayScreens: PO_DISPLAY_SCREENS,
                pspDisplayScreens: PSP_DISPLAY_SCREENS,
                bothDisplayScreens: BOTH_DISPLAY_SCREENS,
            });
        } catch (error) {
            next(adminHandle(req, error, "AdminError", 'admin.banners.index', null, true));
        }
    },
    store: async (req, res, next) => {
        try {
            // return res.json(req.file);

            let backgroundFile = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.BANNERS);
                backgroundFile = uploadFile.filename;
            }

            // plase chched here fun @mo2men 
            // if (req.file) {
            //     const ext = path.extname(req.file.originalname).slice(1).toLowerCase(); // يجيب الامتداد بدون النقطة
            //     if (!BANNER_EXTENSIONS.includes(ext)) {
            //         throw createError(400, `Invalid file type. Allowed types: ${BANNER_EXTENSIONS.join(', ')}`);
            //     }

            //     const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.BANNERS);
            //     backgroundFile = uploadFile.filename;
            // }

            if (req.body.deepLinkType === 'deepLinkPetOwner') {
                req.body.action = req.body.deepLinkPetAction;
            } else if (req.body.deepLinkType === 'deepLinkPSP') {
                req.body.action = req.body.deepLinkPSPAction;
            } else if (req.body.deepLinkType === 'deepLinkBoth') {
                req.body.action = req.body.deepLinkBothAction;
            }

            req.body.payload = req.body.payload ? JSON.parse(req.body.payload) : null;

            let displayScreen = null;

            if (req.body.app === "PetOwner") {
                displayScreen = req.body.poDisplayScreen || null;
            } else if (req.body.app === "PSP") {
                displayScreen = req.body.pspDisplayScreen || null;
            } else if (req.body.app === "Both") {
                displayScreen = req.body.bothDisplayScreen || null;
            }

            const bannerData = {
                ...req.body,
                ...(backgroundFile ? { backgroundFile } : {}),
                displayScreen,
            };

            const banner = await bannerService.store(bannerData);

            if (req.body.isPublic === "0" && Array.isArray(req.body.zipCodesInput)) {

                const cleanZipCodes = [...new Set(
                    req.body.zipCodesInput.filter(zip => zip && zip !== '0' && zip !== 'ALL')
                )];

                const newZipCodes = cleanZipCodes.map(zip => ({
                    bannerId: banner.id,
                    zipCode: zip
                }));

                if (newZipCodes.length) {
                    await zipCodeModel.bulkCreate(newZipCodes);
                }
            }

            req.flash('success', req.t("banner.created"))
            return res.redirect(route('admin.banners.index'))
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.banners.index'));
        }
    },
    async edit(req, res, next) {
        try {
            const banner = await bannerService.findByPk(req.params.bannerId);
            const attributes = [[Sequelize.fn('DISTINCT', Sequelize.col('zipCode')), 'zipCode']];
            const zipCodes = await zipCodeModel.findAll(null, null, null, null, attributes);
            let deepLinkType = null;

            // Combine all deep links into one array for the select
            const deepLinksPetOwner = Object.entries(PET_OWNER_DEEP_LINKS).map(([key, value]) => ({
                key,
                ...value
            }));

            const deepLinksPSP = Object.entries(PSP_DEEP_LINKS).map(([key, value]) => ({
                key,
                ...value
            }));

            const deepLinksBoth = Object.entries(BOTH_DEEP_LINKS).map(([key, value]) => ({
                key,
                ...value
            }));

            const isPSP = banner.action
                ? deepLinksPSP.some(link => link.action === banner.action)
                : null;
            if (isPSP) deepLinkType = 'deepLinkPSP';

            const isPet = banner.action
                ? deepLinksPetOwner.some(link => link.action === banner.action)
                : null;
            if (isPet) deepLinkType = 'deepLinkPetOwner';

            const isBoth = banner.action
                ? deepLinksBoth.some(link => link.action === banner.action)
                : null;
            if (isBoth) deepLinkType = 'deepLinkBoth';

            banner.deepLinkType = deepLinkType;
            banner.payload = banner?.payload ? JSON.stringify(banner?.payload) : null;


            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
                singular: 'Banner',
                banner,
                zipCodes,
                deepLinksPetOwner,
                deepLinksPSP,
                deepLinksBoth,
                poDisplayScreens: PO_DISPLAY_SCREENS,
                pspDisplayScreens: PSP_DISPLAY_SCREENS,
                bothDisplayScreens: BOTH_DISPLAY_SCREENS,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.banners.index', null, true));
        }
    },
    async update(req, res, next) {
        try {
            // return res.json(req.file);
            // return res.json(req.body);
            const banner = await bannerService.findByPk(req.params.bannerId);
            if (!banner) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'banner not found');

            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.BANNERS);
                req.body.backgroundFile = uploadFile.filename;
            }
            // plase chched here fun @mo2men 
            // if (req.file) {
            //     const ext = path.extname(req.file.originalname).slice(1).toLowerCase();
            //     if (!BANNER_EXTENSIONS.includes(ext)) {
            //         req.flash('error', `Invalid file type. Allowed types: ${BANNER_EXTENSIONS.join(', ')}`);
            //         return res.redirect('back'); // يرجع المستخدم للصفحة اللي قبلها
            //     }

            //     const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.BANNERS);
            //     req.body.backgroundFile = uploadFile.filename;
            // }


            if (req.body.deepLinkType === 'deepLinkPetOwner') {
                req.body.action = req.body.deepLinkPetAction;
            } else if (req.body.deepLinkType === 'deepLinkPSP') {
                req.body.action = req.body.deepLinkPSPAction;
            } else if (req.body.deepLinkType === 'deepLinkBoth') {
                req.body.action = req.body.deepLinkBothAction;
            }

            req.body.payload = req.body.payload ? JSON.parse(req.body.payload) : null;

            if (req.body.app === "PetOwner") {
                req.body.displayScreen = req.body.poDisplayScreen || null;
            } else if (req.body.app === "PSP") {
                req.body.displayScreen = req.body.pspDisplayScreen || null;
            } else if (req.body.app === "Both") {
                req.body.displayScreen = req.body.bothDisplayScreen || null;
            }

            await banner.update(req.body);
            // return res.json(banner.id);
            await zipCodeModel.destroy({ bannerId: banner.id });


            if (req.body.isPublic === "0" && Array.isArray(req.body.zipCodesInput)) {

                const cleanZipCodes = [...new Set(
                    req.body.zipCodesInput.filter(zip => zip && zip !== '0' && zip !== 'ALL')
                )];

                const newZipCodes = cleanZipCodes.map(zip => ({
                    bannerId: banner.id,
                    zipCode: zip
                }));

                if (newZipCodes.length) {
                    await zipCodeModel.bulkCreate(newZipCodes);
                }
            }

            // return res.json(req.body);
            req.flash('success', req.t("banner.updated"));
            return res.redirect(route('admin.banners.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.banners.index'));
        }
    },
    destroy: async (req, res, next) => {
        try {
            await zipCodeModel.destroy({ bannerId: req.params.bannerId });
            const banner = await bannerService.findByPk(req.params.bannerId);
            if (!banner) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'banner not found');
            await bannerService.destroy(banner.id);
            req.flash('success', req.t("banner.deleted"));
            return res.redirect(route('admin.banners.index'));
        } catch (error) {
            logger.error(error);
            return adminHandle(res, error);
        }
    },

}   