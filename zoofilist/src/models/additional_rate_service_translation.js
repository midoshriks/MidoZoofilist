'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class AdditionalRateServicesTranslation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models[DATABASE_MODELS.ADDITIONAL_RATE_SERVICE], {
        foreignKey: 'additionalRateServiceId',
        as: 'rateService',
      });


      this.belongsTo(models[DATABASE_MODELS.SUPPORTED_LANGUAGE], {
        foreignKey: 'languageCode',
        targetKey: 'languageCode',
        as: 'language',
      })
    }
  }
  AdditionalRateServicesTranslation.init({
        id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    additionalRateServiceId: DataTypes.INTEGER,
    subtitle: DataTypes.STRING,
    languageCode: DataTypes.STRING,
    description: DataTypes.TEXT
  }, {
    tableName: DATABASE_TABLES.ADDITIONAL_RATE_SERVICE_TRANSLATION,
    sequelize,
    modelName: DATABASE_MODELS.ADDITIONAL_RATE_SERVICE_TRANSLATION,
  });
  return AdditionalRateServicesTranslation;
};