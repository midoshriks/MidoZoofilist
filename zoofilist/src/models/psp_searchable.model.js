'use strict';
const { Model } = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');

module.exports = (sequelize, DataTypes) => {
  class PSPSearchable extends Model {
    static associate(models) {
      // optional, لو احتجته بعدين
      this.belongsTo(models[DATABASE_MODELS.PSP_ACCOUNT], {
        foreignKey: 'pspId',
        as: 'psp'
      });

      this.hasMany(models[DATABASE_MODELS.SERVICE_PRICE], {
        foreignKey: 'pspId',
        sourceKey: 'pspId',
        as: 'pricing'
      });

      this.hasMany(models[DATABASE_MODELS.PSP_AVAILABILITY_TIME], {
        foreignKey: 'pspId',
        sourceKey: 'pspId',
        as: 'availabilityTimes'
      });

      this.hasOne(models[DATABASE_MODELS.ADDRESS_BOOK], {
        foreignKey: 'addressAbleId',
        sourceKey: 'pspId',
        constraints: false,
        scope: {
          addressAbleType: 'PSP',
          isDefault: true
        },
        as: 'defaultAddress'
      });
    }
  }

  PSPSearchable.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },

    pspId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_TABLES.PSP_ACCOUNT,
        key: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE'
    },

    latitude: {
      type: DataTypes.DOUBLE,
      allowNull: true,
      defaultValue: null
    },

    longitude: {
      type: DataTypes.DOUBLE,
      allowNull: true,
      defaultValue: null
    },

    mainImageUrl: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: null
    },

    firstName: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: null
    },

    lastName: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: null
    },

    overAllRating: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0
    },

    overAllRatingCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },

    isOnline: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },

    experienceStartDate: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: null
    },

    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'pending'
    }
  }, {
    tableName: DATABASE_TABLES.PSP_SEARCHABLE,
    sequelize,
    modelName: DATABASE_MODELS.PSP_SEARCHABLE,
    indexes: [
      {
        unique: true,
        name: 'psp_searchable_psp_id_unique',
        fields: ['pspId']
      },
      {
        name: 'psp_searchable_lat_lng_idx',
        fields: ['latitude', 'longitude']
      },
      {
        name: 'psp_searchable_status_idx',
        fields: ['status']
      },
      {
        name: 'psp_searchable_is_online_idx',
        fields: ['isOnline']
      }
    ]
  });

  return PSPSearchable;
};