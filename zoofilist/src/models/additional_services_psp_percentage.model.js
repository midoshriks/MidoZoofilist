'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class AdditionalServicesPspPercentage extends Model {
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

      this.belongsTo(models[DATABASE_MODELS.ADDITIONAL_RATE_SERVICE], {
        foreignKey: 'rateServiceId',
        as: 'servicePrice',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });

      this.belongsTo(models[DATABASE_MODELS.PSP_ACCOUNT], {
        foreignKey: 'pspId',
        as: 'psp',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });
    }
  }
  AdditionalServicesPspPercentage.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    additionalRateId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_TABLES.ADDITIONAL_RATE,
        key: 'id'
      } 
    },
    rateServiceId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_TABLES.ADDITIONAL_RATE_SERVICE,
        key: 'id'
      }
    },
    pspId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_TABLES.PSP_ACCOUNT,
        key: 'id'
      }
    },
    serviceId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_TABLES.SERVICE,
        key: 'id'
      }
    },
    percentage: DataTypes.FLOAT
  }, {
    tableName: DATABASE_TABLES.ADDITIONAL_SERVICES_PSP_PERCENTAGE,
    sequelize,
    modelName: DATABASE_MODELS.ADDITIONAL_SERVICES_PSP_PERCENTAGE,
  });
  return AdditionalServicesPspPercentage;
};