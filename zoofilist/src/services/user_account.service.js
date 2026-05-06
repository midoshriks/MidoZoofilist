const createError = require('http-errors')
const bcryptjs = require('bcryptjs'); // hash password 
const { DATABASE_MODELS } = require('../constants/model-names.constant');
const userAccountModel = require('./crud.service')(DATABASE_MODELS.USER_ACCOUNT);
const moment = require('moment');
const crypto = require('crypto');
const { Op } = require('sequelize');
const { GENERAL_ERROR } = require('../constants/errors.constant');
const config = require('config'); // config
const { logger } = require('../utils/winston');

module.exports = {
    findUserAccountPk: async (pk) => {
        const user = await userAccountModel.findByPk(pk, [{
            model: DATABASE_MODELS.SUPPORTED_LANGUAGE,
            as: 'language'
        }])
        return user
    },

    findUserAccount: async (whereData) => {
        const user = await userAccountModel.findOne(whereData, [{
            model: DATABASE_MODELS.SUPPORTED_LANGUAGE,
            as: 'language'
        },
        {
            model: DATABASE_MODELS.PSP_ACCOUNT,
            as: 'psp'
        },
        {
            model: DATABASE_MODELS.PET_OWNER_ACCOUNTS,
            as: 'owner'
        }
        ])
        return user
    },
    createUserAccount: async (accountData, t) => {
        const { phoneNumber, email, password, socialProvider, socialToken, socialId, isEmailVerified } = accountData;
        const isPSP = accountData.isPSP || false; // default to false if not provided
        const salt = await bcryptjs.genSalt(10)
        const hashedPassword = password ? await bcryptjs.hash(password, salt) : null
        const userAccountDataModel = {
            email,
            phoneNumber,
            password: hashedPassword,
            isPSP,
            socialProvider,
            socialToken,
            socialId,
            isEmailVerified
        }
        // logger.info('Creating user account with data:', userAccountDataModel);
        try {
            return await userAccountModel.create(userAccountDataModel, t)
        } catch (error) {
            logger.info(error);
            if (error.errors && error.errors.length > 0) {
                const foundValue = (error.errors[0].path.includes('email')) ? 'email' : (error.errors[0].path.includes('phoneNumber') ? 'phone_number' : 'unknown_field');
                if (foundValue !== 'unknown_field')
                    throw createError.Conflict(`user.${foundValue}_already_exists`)
                else
                    throw createError(GENERAL_ERROR.SOMETHING_WENT_WRONG_CODE.code, error.message)
            } else {
                throw createError(GENERAL_ERROR.SOMETHING_WENT_WRONG_CODE.code, error.message)
            }
        }

    },
    verifyPassword: async (user, password) => {
        return await bcryptjs.compare(password, user.password);
    },
    deleteAccount: async function (userId, password, transaction = null) {

        const userAccount = await userAccountModel.findByPk(userId);
        if (!userAccount) {
            throw createError(GENERAL_ERROR.NOT_FOUND, 'user.not_found');
        }
        if (password !== 'delete' && !(await this.verifyPassword(userAccount, password))) {
            throw createError.Unauthorized('user.password_invalid')
        }
        // Soft delete
        const timestamp = new Date().toISOString().replace(/[-:.]/g, '');

        await userAccount.update({
            email: `${userAccount.email}_deleted_${timestamp}`,
            phoneNumber: `${userAccount.phoneNumber}_deleted_${timestamp}`,
            socialToken: null,
            socialId: null
        }, { transaction });
        await userAccountModel.destroy({ id: userId }, transaction);
    },
    updateAccount: async (updateData, id, transaction = null) => {
        return await userAccountModel.update(updateData, { id }, transaction);
    },
    resetPassword: async (password, userId, transaction = null) => {
        const salt = await bcryptjs.genSalt(10)
        const hashedPassword = await bcryptjs.hash(password, salt)
        return await userAccountModel.update({ password: hashedPassword }, { id: userId }, transaction);
    }
}