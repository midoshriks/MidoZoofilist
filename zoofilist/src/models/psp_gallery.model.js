'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PSPGallery extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PSPGallery.belongsTo(models[DATABASE_MODELS.PSP_ACCOUNT], {
        foreignKey: 'pspId',
        as: 'psp'
      });
    }
  }
  PSPGallery.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: false
    },
    pspId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    position: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    // rejecting reason
    adminMessage: { 
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: DATABASE_TABLES.PSP_GALLERY,
    sequelize,
    modelName: DATABASE_MODELS.PSP_GALLERY,
  });
  return PSPGallery;
};