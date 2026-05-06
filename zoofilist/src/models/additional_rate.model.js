'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class AdditionalRate extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.hasMany(models[DATABASE_MODELS.ADDITIONAL_RATE_SERVICE], {
        foreignKey: 'additionalRateId',
        as: 'rateServices',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });

      this.hasOne(models[DATABASE_MODELS.ADDITIONAL_RATE_SERVICE], {
        foreignKey: 'additionalRateId',
        as: 'rateService',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });

      this.belongsToMany(models[DATABASE_MODELS.SERVICE], {
        through: models[DATABASE_MODELS.ADDITIONAL_RATE_SERVICE],
        foreignKey: 'additionalRateId',
        otherKey: 'serviceId',
        as: 'services'
      });


      this.hasOne(models[DATABASE_MODELS.ADDITIONAL_RATE_TRANSLATION], {
        foreignKey: 'additionalRateId',
        as: 'translation',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });

    }
  }
  AdditionalRate.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    icon: DataTypes.STRING,
    isHoliday: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    countryCode: {
      type: DataTypes.STRING,
      defaultValue: 'USA'
    },
  }, {
    tableName: DATABASE_TABLES.ADDITIONAL_RATE,
    sequelize,
    modelName: DATABASE_MODELS.ADDITIONAL_RATE,
  });
  return AdditionalRate;
};