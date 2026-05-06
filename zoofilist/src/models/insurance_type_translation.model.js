'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class InsuranceTypeTranslation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      InsuranceTypeTranslation.belongsTo(models[DATABASE_MODELS.INSURANCE_TYPE], {
        foreignKey: 'insuranceTypeId',
        as: 'insuranceType',
      });
      InsuranceTypeTranslation.belongsTo(models[DATABASE_MODELS.SUPPORTED_LANGUAGE], {
        foreignKey: 'languageCode',
        targetKey: 'languageCode',
        as: 'language',
      })
    }
  }
  InsuranceTypeTranslation.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    insuranceTypeId: DataTypes.INTEGER,
    languageCode: DataTypes.STRING,
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING
  }, {
    tableName: DATABASE_TABLES.INSURANCE_TYPE_TRANSLATION,
    sequelize,
    modelName: DATABASE_MODELS.INSURANCE_TYPE_TRANSLATION,
  });
  return InsuranceTypeTranslation;
};