const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const dashRoleModel = require('../crud.service')(DATABASE_MODELS.DASH_ROLE);

module.exports = {
    findAllRoles: async () => {
        const roles = await dashRoleModel.findAll()
        return roles
    },
}
