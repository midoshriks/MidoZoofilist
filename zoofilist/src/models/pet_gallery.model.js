'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PetGallery extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // Define association here
      PetGallery.belongsTo(models[DATABASE_MODELS.PET], {
        foreignKey: 'petId',
        as: 'pet'
      });
    }
  }
  PetGallery.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    petId: DataTypes.INTEGER,
    imageUrl: DataTypes.STRING,
    position: DataTypes.INTEGER,
    isPrivate: DataTypes.BOOLEAN,
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    adminMessage: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: DATABASE_TABLES.PET_GALLERY,
    sequelize,
    modelName: DATABASE_MODELS.PET_GALLERY,
  });
  return PetGallery;
};