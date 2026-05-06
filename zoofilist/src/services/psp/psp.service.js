const createError = require('http-errors');
const db = require('../../models');
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const { buildQueryParams } = require('../../helpers/db.helper');
const PspModel = require('../crud.service')(DATABASE_MODELS.PSP_ACCOUNT);
const { Op, Sequelize } = require('sequelize');

function normalizeDate(dateValue) {
    if (!dateValue) return null;
    const date = new Date(dateValue);
    return Number.isNaN(date.getTime()) ? null : date;
}

function normalizeCountry(country) {
    return String(country || '').trim();
}

function extractCountryFromPsp(psp) {
    if (!psp) return '';

    // أول عنوان فيه country
    if (Array.isArray(psp.addresses) && psp.addresses.length) {
        const addressWithCountry = psp.addresses.find(addr =>
            addr?.country || addr?.countryName || addr?.countryCode
        );

        if (addressWithCountry) {
            return (
                addressWithCountry.country ||
                addressWithCountry.countryName ||
                addressWithCountry.countryCode ||
                ''
            );
        }
    }

    return '';
}

function resolveProfileStatus(psp) {
    return String(psp?.preferencesStatus || '').toLowerCase() === 'completed'
        ? 'Completed Profile'
        : 'Incomplete Profile';
}

module.exports = {
    countAllProfiles: async (filters = {}) => {
        const count = await PspModel.count();
        return count;
    },
    findAllProfiles: async (queryParams = {}, options = {}) => {
        const filter = {}

        const { Op } = require('sequelize');

        queryParams.createdAt = {
            ['gte']: queryParams.fromDate || '',
            ['lte']: queryParams.toDate || ''
        };

        const dateFields = ['createdAt'];
        const dateFilters = buildQueryParams(queryParams, dateFields, 'DATE');
        Object.assign(filter, dateFilters);

        // بعد الـ dateFilters
        if (queryParams.isTest !== '' && queryParams.isTest !== undefined) {
            filter.isTest = queryParams.isTest === 'true';
        }

        if (queryParams.search) {
            const search = queryParams.search.trim();

            filter[Op.or] = [
                { firstName: { [Op.like]: `%${search}%` } },
                { lastName: { [Op.like]: `%${search}%` } },
                { status: { [Op.like]: `%${search}%` } },
                { accountStatus: { [Op.like]: `%${search}%` } },
                { '$user.email$': { [Op.like]: `%${search}%` } },
                { '$user.phoneNumber$': { [Op.like]: `%${search}%` } }
            ];
        }

        const relations = [
            { model: DATABASE_MODELS.USER_ACCOUNT, as: 'user' },
            { model: DATABASE_MODELS.PSP_SEARCHABLE, as: 'searchable' },
        ]


        const order = [['createdAt', 'DESC']];

        const psps = await PspModel.findAndCountAll(
            relations, // relations
            order, // order
            options.limit, // limit
            filter, // whereData
            null, // attributes
            null, // page
            options.offset // offset
        );
        return psps;
    },
    findPspById: async (pspId) => {
        const relations = [
            { model: DATABASE_MODELS.USER_ACCOUNT, as: 'user' },
            { model: DATABASE_MODELS.INSURANCE, as: 'insurances' },
            { model: DATABASE_MODELS.SERVICE, as: 'services' },
            { model: DATABASE_MODELS.PSP_GALLERY, as: 'mainImage' },
            { model: DATABASE_MODELS.ADDRESS_BOOK, as: 'addresses' },
            {
                model: DATABASE_MODELS.PSP_PREFERENCE_SECTION,
                as: 'preferences',
                relations: [
                    {
                        model: DATABASE_MODELS.PSP_PREFERENCE,
                        as: 'pspPreferences',
                        separate: true,
                        order: [['order', 'asc']],
                        relations: [
                            {
                                model: DATABASE_MODELS.PSP_PREFERENCE_OPTION,
                                as: 'options',
                                separate: true,
                                order: [['order', 'asc']],
                            }
                        ]
                    }
                ]
            }
        ];

        const order = [['createdAt', 'DESC']];
        const whereData = { id: pspId };

        const psps = await PspModel.findAll(relations, order, 1, whereData);

        if (!psps || !psps.length) {
            throw createError(404, 'PSP not found');
        }

        return psps[0];
    },

    getSummary: async () => {
        const total = await PspModel.count();
        const completed = await PspModel.count({ status: 'completed' });
        const uncompleted = await PspModel.count({
            [Op.or]: [
                { isBasicInfoComplete: false },
                { setDefaultAddress: false },
                { preferencesStatus: { [Op.ne]: 'completed' } },
                { quizStatus: { [Op.ne]: 'pass' } },
            ]
        });
        const real = await PspModel.count({ isTest: false });
        const test = await PspModel.count({ isTest: true });

        return { total, completed, uncompleted, real, test };
    },
};