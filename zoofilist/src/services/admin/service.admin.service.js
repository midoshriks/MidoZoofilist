const createError = require('http-errors')
// const bcryptjs = require('bcryptjs'); // hash password 
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const serviceAdminModel = require('../crud.service')(DATABASE_MODELS.SERVICE);
const pspPreferenceSectionModel = require('../crud.service')(DATABASE_MODELS.PSP_PREFERENCE_SECTION);

const { Op } = require('sequelize');
const { logger } = require('../../utils/winston');


module.exports = {
    findAllServices: async () => {
        const services = await serviceAdminModel.findAll(
            [
                {
                    model: DATABASE_MODELS.SERVICE_PRICE_CRITERIA,
                    as: 'criteria',
                },
                {
                    model: DATABASE_MODELS.ADDITIONAL_RATE,
                    as: 'additionalRates',
                    relation: {
                        model: DATABASE_MODELS.ADDITIONAL_RATE_SERVICE,
                        as: 'rateService',
                    }
                },
                {
                    model: DATABASE_MODELS.PSP_PREFERENCE_SECTION,
                    as: 'sections',
                },
                {
                    model: DATABASE_MODELS.SERVICES_TIME_SLOT,
                    as: 'slots',
                },
                {
                    model: DATABASE_MODELS.ADDITIONAL_RATE_SERVICE,
                    as: 'additionalRateServices',
                }
            ],
            [['position', 'ASC']]

        );
        return services;
    },
    store: async (data, transaction) => {
        const service = await serviceAdminModel.create(data, transaction);
        return service;
    },
    findByPk: async (serviceId) => {
        // logger.info(`Finding service with ID: ${serviceId}`);
        const serviceData = await serviceAdminModel.findByPk(serviceId,
            [

                {
                    model: DATABASE_MODELS.SERVICE_PRICE_CRITERIA,
                    as: 'criteria',
                },
                // {
                //     model: DATABASE_MODELS.ADDITIONAL_RATE,
                //     as: 'additionalRates',
                //     relation: {
                //         model: DATABASE_MODELS.ADDITIONAL_RATE_SERVICE,
                //         as: 'rateService',
                //     }
                // },
                {
                    model: DATABASE_MODELS.ADDITIONAL_RATE_SERVICE,
                    as: 'additionalRateServices',
                    relations: [
                        {
                            model: DATABASE_MODELS.ADDITIONAL_RATE,
                            as: 'additionalRate'
                        }
                    ]
                },

                {
                    model: DATABASE_MODELS.PSP_PREFERENCE_SECTION,
                    as: 'sections',
                    order: [['order', 'asc']],
                    separate: true,
                    relations: [
                        {
                            model: DATABASE_MODELS.PSP_PREFERENCE,
                            as: 'preferences',
                            through: { attributes: [] },
                            // order: [['order', 'asc']],
                            // separate: true,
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
                },
                {
                    model: DATABASE_MODELS.SERVICES_TIME_SLOT,
                    as: 'slots',
                },

            ]
        );

        // 🔹 JS-side sorting for preferences (belongsToMany)
        serviceData.sections.forEach(section => {
            if (section.preferences) {
                section.preferences.sort((a, b) => a.order - b.order);

                section.preferences.forEach(pref => {
                    if (pref.options) {
                        pref.options.sort((a, b) => a.order - b.order);
                    }
                });
            }
        });

        // 🔹 JS-side sorting for sections (optional, if you want stable sorting)
        serviceData.sections.sort((a, b) => a.order - b.order);

        return serviceData;
    },
    update: async (serviceId, data) => {
        const service = await serviceAdminModel.findOne(serviceId);
        if (!service) throw new Error('service not found');
        return await service.update(data);
    },
    destroy: async (serviceId) => {
        await serviceAdminModel.destroy({ id: serviceId });
    },

    // Find service by with time slots
    findServiceWithSlots: async (where) => {
        return await serviceAdminModel.findOne(
            where,
            [
                {
                    model: DATABASE_MODELS.SERVICES_TIME_SLOT,
                    as: 'slots',
                }
            ]
        );
    },

    // findServiceWithAdditionalRates: async (where) => {
    //     return await serviceAdminModel.findOne(
    //         where,
    //         [
    //             {
    //                 model: DATABASE_MODELS.ADDITIONAL_RATE_SERVICE,
    //                 as: 'additionalRateServices',
    //             }
    //         ]
    //     );
    // }

    findServiceWithAdditionalRates: async (where) => {
        return await serviceAdminModel.findOne(
            where,
            [
                {
                    model: DATABASE_MODELS.ADDITIONAL_RATE_SERVICE,
                    as: 'additionalRateServices',
                    relations: [
                        {
                            model: DATABASE_MODELS.ADDITIONAL_RATE,
                            as: 'additionalRate'
                        }
                    ]
                }
            ]
        );
    }

}

