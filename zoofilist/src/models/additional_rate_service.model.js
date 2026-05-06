'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class AdditionalRateService extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models[DATABASE_MODELS.ADDITIONAL_RATE], {
        foreignKey: 'additionalRateId',
        as: 'additionalRate',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });


      this.hasMany(models[DATABASE_MODELS.ADDITIONAL_SERVICES_PSP_PERCENTAGE], {
        foreignKey: 'rateServiceId',
        as: 'pspPercentages',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });

      this.hasOne(models[DATABASE_MODELS.ADDITIONAL_SERVICES_PSP_PERCENTAGE], {
        foreignKey: 'rateServiceId',
        as: 'pspPercentage',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });


      this.hasOne(models[DATABASE_MODELS.ADDITIONAL_RATE_SERVICE_TRANSLATION], {
        foreignKey: 'additionalRateServiceId',
        as: 'translation',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });
    }
  }
  AdditionalRateService.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    serviceId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_TABLES.SERVICE,
        key: 'id'
      }
    },
    additionalRateId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_TABLES.ADDITIONAL_RATE,
        key: 'id'
      }
    },
    subtitle: DataTypes.STRING,
    description: DataTypes.STRING,
    unit: DataTypes.ENUM('hour', 'day', 'service', 'item', 'kg', 'km', 'session', 'week', 'other'),
    defaultValue: DataTypes.FLOAT,
  }, {
    tableName: DATABASE_TABLES.ADDITIONAL_RATE_SERVICE,
    sequelize,
    modelName: DATABASE_MODELS.ADDITIONAL_RATE_SERVICE,
    indexes: [
      {
        unique: true,
        fields: ['serviceId', 'additionalRateId'],
        name: 'unique_service_additionalRate'
      }
    ]
  });
  return AdditionalRateService;
};