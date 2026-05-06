'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class OTP extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  OTP.init({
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
    code: DataTypes.STRING,
    otpAbleType: DataTypes.STRING,
    otpAbleId: DataTypes.INTEGER,
    contactType: DataTypes.STRING,
    contactValue: DataTypes.STRING,
    purpose: DataTypes.STRING,
    isUsed: DataTypes.BOOLEAN,
    attemptsNo: DataTypes.INTEGER,
    expiresAt: DataTypes.DATE,
    status: DataTypes.ENUM('verified', 'unverified'),
    transactionType: DataTypes.ENUM('sent', 'resent'),
    deviceId: DataTypes.STRING,
    serviceProvider: DataTypes.STRING,

  }, {
    tableName: DATABASE_TABLES.OTP,
    sequelize,
    modelName: DATABASE_MODELS.OTP,
  });
  return OTP;
};