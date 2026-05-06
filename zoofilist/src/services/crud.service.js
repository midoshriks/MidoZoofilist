const createError = require('http-errors')
const db = require('../models');
const { Op, where } = require('sequelize');
const { buildIncludeOptions } = require('../helpers/db.helper');
const { logger } = require('../utils/winston');



module.exports = (model) => ({
    findByPk: async (pk, relations = null) => {
        try {
            const options = {};
            if (relations) {
                options.include = buildIncludeOptions(relations);
            }
            const record = await db[model].findByPk(pk, options);
            return record
        } catch (error) {
            throw createError(500, error)
        }
    },
    findOne: async (whereData, relations = null) => {
        const options = {
            where: whereData // object
        };

        if (relations) {
            options.include = buildIncludeOptions(relations);
        }

        const record = await db[model].findOne(options);
        return record;

    },

    findOneOr: async (whereOrData) => {
        try {
            const record = await db[model].findOne({
                where: {
                    [Op.or]: whereOrData,
                }
            })
            return record
        } catch (error) {
            throw createError(500, error)
        }
    },
    findAll: async (relations = null, order = null, limit = null, whereData = null, attributes = null, page = null) => {
        try {
            const options = {};
            if (attributes) {
                options.attributes = attributes; // array
            };
            if (whereData) {
                options.where = whereData; // object
            };
            if (order) {
                options.order = order; // array of arrays
            }
            if (limit) {
                options.limit = limit; // array
            }
            if (page) {
                options.offset = (page - 1) * limit; // number
            }
            if (relations) {
                options.include = buildIncludeOptions(relations); // array
            }

            const records = await db[model].findAll(options);
            return records;
        } catch (error) {
            throw createError(500, error);
        }
    },
    findAndCountAll: async (relations = null, order = null, limit = null, whereData = null, attributes = null, page = null, offset = null) => {
        try {
            const options = {};
            if (attributes) {
                options.attributes = attributes; // array
            };
            if (whereData) {
                options.where = whereData; // object
            };
            if (order) {
                options.order = order; // array
            }
            if (limit) {
                options.limit = +limit; // number
            }
            if (page) {
                options.offset = (page - 1) * limit; // number
            }
            if (offset) {
                options.offset = offset; // number
            }

            if (relations) {
                options.include = buildIncludeOptions(relations);
            }
            // options.distinct = true; // Ensure distinct count when using include
            options.subQuery = false; // Disable subquery to get correct count with pagination and associations
            // options.raw = true; // Return plain objects instead of Sequelize instances
            // options.group = ['PSPAccount.id'];  // Group by primary key to avoid count issues with associations
            const records = await db[model].findAndCountAll(options);
            return records;
        } catch (error) {
            throw createError(500, error);
        }
    },
    findOrCreate: async (whereData, defaultsData, transaction = null) => {
        try {
            const [record, created] = await db[model].findOrCreate(
                {
                    where: whereData,
                    defaults: defaultsData,
                    transaction
                },

            );
            return { record, created };
        } catch (error) {
            throw createError(500, error);
        }
    },
    findAndUpdateOrCreate: async (whereData, data, transaction = null) => {
        try {
            await db[model].upsert(
                {
                    ...whereData,
                    ...data,
                },
                { returning: true }
            );

            const record = await db[model].findOne({
                where: whereData
            });

            return record.get({ plain: true });
        } catch (error) {
            throw createError(500, error);
        }
    },
    create: async (dataModel, transaction = null) => {
        try {
            return await db[model].create(dataModel, { transaction })
        } catch (error) {
            throw createError(500, error)
        }
    },
    bulkCreate: async (dataModel, transaction = null, options = {}) => {
        return await db[model].bulkCreate(dataModel, {
            transaction,
            ...options
        });
    },
    update: async (updateData, whereData, transaction = null) => {
        try {
            return await db[model].update(updateData, {
                where: {
                    [Op.and]: whereData
                }
            }, transaction)
        } catch (error) {
            throw createError(500, error)
        }
    },
    count: async (whereData, transaction = null) => {
        try {
            return await db[model].count({
                where: whereData,
            }, transaction);
        } catch (error) {
            throw createError(500, error);
        }
    },
    destroy: async (whereData, transaction = null, individualHooks = false) => {
        try {
            return await db[model].destroy({
                where: whereData,
                individualHooks
            }, transaction);
        } catch (error) {
            throw createError(500, error);
        }
    },
    bulkDestroy: async (whereData, field, values, transaction = null, individualHooks = false) => {
        try {
            return await db[model].destroy({
                where: {
                    ...whereData,
                    [field]: { [Op.in]: values }
                },
                individualHooks,
                transaction
            });
        } catch (error) {
            throw createError(500, error);
        }
    }


})