'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class AdditionalRateTranslation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models[DATABASE_MODELS.ADDITIONAL_RATE], {
        foreignKey: 'additionalRateId',
        as: 'rate',
      });

      this.belongsTo(models[DATABASE_MODELS.SUPPORTED_LANGUAGE], {
        foreignKey: 'languageCode',
        targetKey: 'languageCode',
        as: 'language',
      })
    }
  }
  AdditionalRateTranslation.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    additionalRateId: DataTypes.INTEGER,
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    languageCode: DataTypes.STRING
  }, {
    tableName: DATABASE_TABLES.ADDITIONAL_RATE_TRANSLATION,
    sequelize,
    modelName: DATABASE_MODELS.ADDITIONAL_RATE_TRANSLATION,
  });
  return AdditionalRateTranslation;
};