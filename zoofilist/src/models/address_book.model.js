'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class AddressBook extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  AddressBook.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    addressAbleId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    addressAbleType: {
      type: DataTypes.STRING,
      allowNull: false
    },
    homeType: {
      type: DataTypes.ENUM('apartment', 'house', 'work', 'farm', 'other'), // ✅ expanded enum
    },
    yardType: {
      type: DataTypes.ENUM('noYard', 'smallYard', 'largeYard', 'fenced', 'unfenced'),
      allowNull: false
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
      tableName: DATABASE_TABLES.ADDRESS_BOOK,
      sequelize,
      modelName: DATABASE_MODELS.ADDRESS_BOOK,
    }
  );
  return AddressBook;
};