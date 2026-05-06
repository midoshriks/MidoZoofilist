const createError = require('http-errors')
const bcryptjs = require('bcryptjs'); // hash password 
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const dashUserModel = require('../crud.service')(DATABASE_MODELS.DASH_USER);
const { Op } = require('sequelize');


module.exports = {
    findUser: async (whereData) => {

        const user = await dashUserModel.findOne(whereData,
            [{
                model: DATABASE_MODELS.DASH_ROLE,
                as: 'role'
            }]
        )

        return user
    },

    updateUser: async (updateData, id) => {
        return await dashUserModel.update(updateData, { id })
    },


    resetPassword: async (userData, transaction) => {
        const { password } = userData;
        const salt = await bcryptjs.genSalt(10)
        const hashedPassword = await bcryptjs.hash(password, salt)
        return await dashUserModel.update(
            { password: hashedPassword, 'active': true, token: null },
            [{
                id: userData.payload.aud, token: {
                    [Op.not]: null
                }
            }],
            transaction,
        )
    },

    createUser: async (userData, t, transaction) => {
        const existingUser = await dashUserModel.findOne({ email: userData.email });
        if (existingUser) {
            throw createError.Conflict(t(`user.email_already_exists`))
        }
        const { email, roleId } = userData;
        const userDataModel = { email, roleId };
        return await dashUserModel.create(userDataModel, transaction)
    },

    saveToken: async (userData) => {
        return await dashUserModel.update({ token: userData.token }, { id: userData.userId })
    },

    verifyPassword: async (user, password) => {
        return await bcryptjs.compare(password, user.password)
    }

}