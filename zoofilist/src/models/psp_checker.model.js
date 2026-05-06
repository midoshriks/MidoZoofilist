'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PspChecker extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PspChecker.belongsTo(models[DATABASE_MODELS.PSP_ACCOUNT], {
        foreignKey: 'pspId',
        as: 'psp',
        onDelete: 'CASCADE',
      })
    }
  }
  PspChecker.init({
    pspId: DataTypes.INTEGER,
    candidateId: DataTypes.STRING,
    status: DataTypes.STRING
  }, {
    tableName: DATABASE_TABLES.PSP_CHECKER,
    sequelize,
    modelName: DATABASE_MODELS.PSP_CHECKER,
  });
  return PspChecker;
};