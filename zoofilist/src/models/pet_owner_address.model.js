'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
const { getModelConfig } = require('../utils/db');
module.exports = (sequelize, DataTypes) => {
  const getModelConf = getModelConfig(DATABASE_TABLES.PET_OWNER_ADDRESSES, DATABASE_MODELS.PET_OWNER_ADDRESSES);
  class PetOwnerAddress extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  PetOwnerAddress.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    ownerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_MODELS.PET_OWNER_ACCOUNTS, // Assuming the model name is PetOwners
        key: 'id'
      }
    },
    addressType: {
      type: DataTypes.ENUM('apartment', 'house', 'work')
    },
    addressTitle: DataTypes.STRING,
    city: DataTypes.STRING,
    state: DataTypes.STRING,
    street: DataTypes.STRING,
    postalCode: DataTypes.STRING,
    country: DataTypes.STRING,
    addressDetails: DataTypes.TEXT,
    latitude: DataTypes.FLOAT,
    longitude: DataTypes.FLOAT,
    isDefault: DataTypes.BOOLEAN,
    phoneNumber: DataTypes.STRING,
    isPhoneVerified: DataTypes.BOOLEAN,
    status: {
      type: DataTypes.ENUM('unverified', 'verified'),
      defaultValue: 'unverified'
    }
  },
    {
      tableName: DATABASE_TABLES.PET_OWNER_ADDRESSES,
      sequelize,
      modelName: DATABASE_MODELS.PET_OWNER_ADDRESSES,
    }
  );
  return PetOwnerAddress;
};