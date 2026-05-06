'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class Insurance extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // insurance belongs to insurance type
      Insurance.belongsTo(models[DATABASE_MODELS.INSURANCE_TYPE], {
        foreignKey: 'insuranceTypeId',
        as: 'insuranceType'
      });

      // insurance belongs to psp
      Insurance.belongsTo(models[DATABASE_MODELS.PSP_ACCOUNT], {
        foreignKey: 'pspId',
        as: 'psp'
      });
    }
  }
  Insurance.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    pspId: DataTypes.INTEGER,
    providerName: DataTypes.STRING,
    insuranceRefNumber: DataTypes.STRING,
    startDate: DataTypes.DATE,
    expirationDate: DataTypes.DATE,
    insuranceTypeId: DataTypes.INTEGER,
    documentPath: DataTypes.STRING,
    status: {
      type: DataTypes.ENUM('pending', 'verified', 'rejected'),
      defaultValue: 'pending'
    }
  }, {
    tableName: DATABASE_TABLES.INSURANCE,
    sequelize,
    modelName: DATABASE_MODELS.INSURANCE,
  });
  return Insurance;
};