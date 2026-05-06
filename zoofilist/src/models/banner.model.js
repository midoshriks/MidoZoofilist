'use strict';
const { Model } = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
const { BANNER } = require('../utils/route');

module.exports = (sequelize, DataTypes) => {
  class Banner extends Model {
    static associate(models) {
      // associations here (e.g. Banner.hasMany(models.ZipCode))
      Banner.hasMany(models[DATABASE_MODELS.ZIP_CODE], {
        foreignKey: 'bannerId',
        as: 'zipCodes',
        onDelete: 'CASCADE',
        hooks: true
      });
    }
  }

  Banner.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    app: {
      type: DataTypes.ENUM('PSP', 'PetOwner', "Both"),
      allowNull: false
    },
    languageCode: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'en'
    },
    backgroundType: {
      type: DataTypes.ENUM('lottie', 'image'),
      allowNull: false
    },
    backgroundFile: {
      type: DataTypes.STRING,
      allowNull: false
    },
    appTheme: {
      type: DataTypes.ENUM('dark', 'light', 'both'),
      allowNull: false
    },
    position: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    countryCode: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'US'
    },
    displayScreen: {
      type: DataTypes.STRING,
      allowNull: false
    },
    action: {
      type: DataTypes.STRING,
      allowNull: true
    },
    externalLink: {
      type: DataTypes.STRING,
      allowNull: true
    },
    payload: {
      type: DataTypes.JSON,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive', 'pending'),
      allowNull: false
    },
    startAt: {
      type: DataTypes.DATE,
      allowNull: false
    },
    endAt: {
      type: DataTypes.DATE,
      allowNull: false
    },
    countryCode: {
      type: DataTypes.STRING,
      defaultValue: 'USA'
    },
    isPublic: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    minVersionIos: {
      type: DataTypes.STRING,
      allowNull: true
    },
    minVersionAndroid: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {
    tableName: DATABASE_TABLES.BANNER,
    sequelize,
    modelName: DATABASE_MODELS.BANNER,
  });

  return Banner;
};
