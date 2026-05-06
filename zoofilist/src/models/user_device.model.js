'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class UserDevice extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  UserDevice.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_TABLES.USER_ACCOUNT, // Table name (usually pluralized by Sequelize)
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    uuid: DataTypes.STRING,
    deviceType: {
      type: DataTypes.ENUM('IOS', 'Android', 'Web', 'Other'),
      allowNull: false,
      defaultValue: 'Other'
    },
    deviceModel: DataTypes.STRING,
    osVersion: DataTypes.STRING,
    deviceAbleId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    deviceAbleType: {
      type: DataTypes.STRING,
      allowNull: true
    },
    appVersion: DataTypes.STRING,
    deviceToken: DataTypes.STRING,
    isEmulator: DataTypes.BOOLEAN,
    isRootedOrJailbroken: DataTypes.BOOLEAN,
    language: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'en'
    },
    otherInformation: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: null
    },
    lastOpen: DataTypes.DATE
  }, {
    tableName: DATABASE_TABLES.USER_DEVICE,
    timestamps: true,
    sequelize,
    modelName: DATABASE_MODELS.USER_DEVICE,
  });
  return UserDevice;
};