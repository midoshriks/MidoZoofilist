const createError = require('http-errors')
const bcryptjs = require('bcryptjs'); // hash password 
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const dashVaccineModel = require('../crud.service')(DATABASE_MODELS.VACCINE);
const { Op } = require('sequelize');
const { create, store } = require('../../controllers/admin/vaccine.admin.controller');


module.exports = {
    findAllVaccines: async () => {
        // const vaccines = await dashVaccineModel.findAll()
        // notes: this the relation with pet types
        const vaccines = await dashVaccineModel.findAll([
            {
                model: DATABASE_MODELS.PET_TYPE,
                as: 'petTypes',
            },
            {
                model: DATABASE_MODELS.PET,
                as: 'pets'
            }
        ])
        return vaccines
    },
    findOne: async (whereData) => {
        return await dashVaccineModel.findOne(whereData);
    },


    findByPk: async (vaccineId) => {
        return await dashVaccineModel.findByPk(vaccineId, [
            {
                model: DATABASE_MODELS.PET_TYPE,
                as: 'petTypes'
            },
            {
                model: DATABASE_MODELS.PET,
                as: 'pets'
            }
        ]);
    },

    store: async (data, transaction) => {
        const vaccine = await dashVaccineModel.create(data, transaction);
        return vaccine;
    },

    update: async (vaccineId, data) => {
        const vaccine = await dashVaccineModel.findByPk(vaccineId);
        if (!vaccine) throw new Error('Vaccine not found');
        return await vaccine.update(data);
    },

    destroy: async (vaccineId) => {
        // return await dashVaccineModel.destroy({ id: vaccineId }, null, true);
        return await dashVaccineModel.destroy({ id: vaccineId });
    },



}

