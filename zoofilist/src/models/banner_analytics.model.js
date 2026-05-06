'use strict';
const { Model } = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');

module.exports = (sequelize, DataTypes) => {
  class BannerAnalytics extends Model {
    static associate(models) {
      // Association with Banner
      BannerAnalytics.belongsTo(models[DATABASE_MODELS.BANNER], {
        foreignKey: 'bannerId',
        as: 'banner',
        onDelete: 'CASCADE'
      });

      // Banner Association with PSP_ACCOUNT
      BannerAnalytics.belongsTo(models[DATABASE_MODELS.PSP_ACCOUNT], {
        foreignKey: 'userId',
        constraints: false,
        as: 'psp',
        scope: {
          app: 'PSP'
        }
      });

      // Banner Association with PET_OWNER_ACCOUNTS
      BannerAnalytics.belongsTo(models[DATABASE_MODELS.PET_OWNER_ACCOUNTS], {
        foreignKey: 'userId',
        constraints: false,
        as: 'owner',
        scope: {
          app: 'PetOwner'
        }
      });
    }
  }

  BannerAnalytics.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    bannerId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    app: {
      type: DataTypes.ENUM('PSP', 'PetOwner'), // ✅ enum for safety
      allowNull: false
    },
    eventType: {
      type: DataTypes.ENUM('impression', 'view', 'action'),
      allowNull: false
    },
    deviceType: {
      type: DataTypes.ENUM('iOS', 'android', 'website'),
      allowNull: false
    },
    extraPayload: {
      type: DataTypes.JSON,
      allowNull: true
    }
  }, {
    tableName: DATABASE_TABLES.BANNER_ANALYTICS,
    sequelize,
    modelName: DATABASE_MODELS.BANNER_ANALYTICS,
    indexes: [
      {
        unique: true,
        fields: ['bannerId', 'userId', 'app', 'eventType', 'deviceType']
      }
    ]
  });

  return BannerAnalytics;
};
