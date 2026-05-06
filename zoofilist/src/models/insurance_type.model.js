'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class InsuranceType extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      InsuranceType.hasMany(models[DATABASE_MODELS.INSURANCE_TYPE_TRANSLATION], {
        foreignKey: 'insuranceTypeId',
        as: 'translations',
        onDelete: 'CASCADE',
      });
      // For getting one translation (by language code)
      InsuranceType.hasOne(models[DATABASE_MODELS.INSURANCE_TYPE_TRANSLATION], {
        foreignKey: 'insuranceTypeId',
        as: 'translation', // this is for single translation
        onDelete: 'CASCADE',
      });
      InsuranceType.hasMany(models[DATABASE_MODELS.INSURANCE], {
        foreignKey: 'insuranceTypeId',
        as: 'insurances',
        onDelete: 'set null',
      });
    }
  }
  InsuranceType.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    icon: DataTypes.STRING,
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  }, {
    tableName: DATABASE_TABLES.INSURANCE_TYPE,
    sequelize,
    modelName: DATABASE_MODELS.INSURANCE_TYPE,
  });
  return InsuranceType;
};