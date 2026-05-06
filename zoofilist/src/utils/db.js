// const { sequelize } = require('../models');


module.exports = {
    getModelConfig: async (tableName, modelName) => {
        return {
            tableName,
            // sequelize: require('../models').sequelize,
            modelName,
        }
    }
}