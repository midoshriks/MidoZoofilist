const db = require('../models');
const { Op } = require('sequelize');
const { sequelize } = require('../models');

module.exports = {
    buildIncludeOptions: (relations) => {
        return relations.map(relation => {
            const includeObj = {
                model: db[relation.model],
                as: relation.as,
                where: relation.where || undefined,
                attributes: relation.attributes || undefined,
                separate: relation.separate || false, // whether to run a separate query for this relation
                order: relation.order || undefined,
                required: relation.required || false, // force inner join if true else left join
                limit: relation.limit || undefined,
                offset: relation.offset || undefined
            };

            if (relation.relations) {
                includeObj.include = module.exports.buildIncludeOptions(relation.relations); // ✅ direct reference
            }

            return includeObj;
        });
    },

    buildQueryParams: (query, fields, type, collectionField) => {
        const queryParams = {};

        const toNumber = (v) => {
            if (v === undefined || v === null || v === '') return undefined;
            const n = Number(v);
            return Number.isFinite(n) ? n : undefined;
        };

        const toDate = (v) => {
            if (v === undefined || v === null || v === '') return undefined;
            const d = new Date(v);
            return Number.isNaN(d.getTime()) ? undefined : d;
        };

        fields.forEach((field) => {
            const conditionalField = collectionField || field;
            const rawValue = query[field];

            const nestedRange =
                rawValue &&
                    typeof rawValue === 'object' &&
                    !Array.isArray(rawValue)
                    ? rawValue
                    : null;

            const gteValue = nestedRange?.gte ?? query[`${field}[gte]`];
            const lteValue = nestedRange?.lte ?? query[`${field}[lte]`];
            const hasRange = gteValue !== undefined || lteValue !== undefined;

            switch (type) {
                case 'STRING':
                case 'TEXT': {
                    if (
                        rawValue === undefined ||
                        rawValue === null ||
                        rawValue === '' ||
                        typeof rawValue === 'object'
                    ) {
                        return;
                    }

                    queryParams[conditionalField] = { [Op.like]: `%${rawValue}%` };
                    break;
                }

                case 'INTEGER':
                case 'BIGINT':
                case 'FLOAT':
                case 'DECIMAL': {
                    if (hasRange) {
                        const range = {};
                        const gte = toNumber(gteValue);
                        const lte = toNumber(lteValue);

                        if (gte !== undefined) range[Op.gte] = gte;
                        if (lte !== undefined) range[Op.lte] = lte;

                        if (gte !== undefined || lte !== undefined) {
                            queryParams[conditionalField] = range;
                        }
                    } else {
                        const exact = toNumber(rawValue);
                        if (exact !== undefined) {
                            queryParams[conditionalField] = exact;
                        }
                    }
                    break;
                }

                case 'DATE': {
                    if (hasRange) {
                        const range = {};
                        const gte = toDate(gteValue);
                        const lte = toDate(lteValue);

                        if (gte !== undefined) range[Op.gte] = gte;
                        if (lte !== undefined) range[Op.lte] = lte;

                        if (gte !== undefined || lte !== undefined) {
                            queryParams[conditionalField] = range;
                        }
                    } else {
                        const exact = toDate(rawValue);
                        if (exact !== undefined) {
                            queryParams[conditionalField] = exact;
                        }
                    }
                    break;
                }

                case 'BOOLEAN': {
                    if (rawValue === undefined || rawValue === null || rawValue === '') return;
                    queryParams[conditionalField] = rawValue === 'true' || rawValue === true;
                    break;
                }

                default: {
                    if (rawValue === undefined || rawValue === null || rawValue === '') return;
                    queryParams[conditionalField] = rawValue;
                    break;
                }
            }
        });

        return queryParams;
    },

    buildPaginationOptions: (page = 1, limit = 20) => {
        const pageNum = Math.max(1, parseInt(page) || 1);
        const limitNum = Math.min(10000, Math.max(1, parseInt(limit) || 20));

        return {
            skip: (pageNum - 1) * limitNum,
            limit: limitNum,
            page: pageNum
        };
    }

}

