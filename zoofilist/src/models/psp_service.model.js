'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PSPService extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PSPService.belongsTo(models[DATABASE_MODELS.PSP_ACCOUNT], {
        foreignKey: 'pspId',
        as: 'psp'
      });

      PSPService.belongsTo(models[DATABASE_MODELS.SERVICE], {
        foreignKey: 'serviceId',
        as: 'service'
      });


    }
  }
  PSPService.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    pspId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_MODELS.PSP_ACCOUNT,
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    serviceId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_MODELS.SERVICE,
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    status: {
      type: DataTypes.ENUM('pending', 'completed'),
      defaultValue: 'pending'
    },
    preferencesStatus: {
      type: DataTypes.ENUM('notStarted', 'inProgress', 'completed'),
      defaultValue: 'notStarted'
    },
    criteria: {
      type:  DataTypes.ENUM('pending', 'completed'),
      defaultValue: 'pending'
    },
    slots: {
      type: DataTypes.ENUM('pending', 'completed'),
      defaultValue: 'pending'
    },
    rates: {
      type: DataTypes.ENUM('notStarted', 'completed'),
      defaultValue: 'notStarted'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  }, {
    tableName: DATABASE_TABLES.PSP_SERVICE,
    sequelize,
    modelName: DATABASE_MODELS.PSP_SERVICE,
  });
  return PSPService;
};