'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PetOwnerAccount extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PetOwnerAccount.belongsTo(models[DATABASE_MODELS.USER_ACCOUNT], {
        foreignKey: 'userId',
        as: 'user'
      });

      PetOwnerAccount.hasMany(models[DATABASE_MODELS.PET], {
        key: 'userId',
        foreignKey: 'userId',
        as: 'pets'
      });

      // addresses
      PetOwnerAccount.hasMany(models[DATABASE_MODELS.ADDRESS_BOOK], {
        foreignKey: 'addressAbleId',
        constraints: false,
        scope: {
          addressAbleType: 'PetOwner'
        },
        as: 'addresses'
      });

      // notifications
      PetOwnerAccount.hasMany(models[DATABASE_MODELS.APP_NOTIFICATION], {
        foreignKey: 'notificationAbleId',
        constraints: false,
        scope: {
          notificationAbleType: 'PetOwner'
        },
        as: 'notifications'
      });

    }
  }
  PetOwnerAccount.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: DataTypes.INTEGER,
    icon: DataTypes.STRING,
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    birthDate: DataTypes.DATE,
    gender: {
      type: DataTypes.ENUM('male', 'female', 'pns'),
      defaultValue: 'pns'
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive', 'suspended', 'approved'),
      defaultValue: 'approved'
    },
    loginStatus: {
      type: DataTypes.ENUM('loggedIn', 'loggedOut', 'suspended'),
      defaultValue: 'loggedOut'
    },
    backgroundCheckStatus: {
      type: DataTypes.ENUM('pending', 'approved', 'rejected'),
      defaultValue: null
    }
  }, {
    tableName: DATABASE_TABLES.PET_OWNER_ACCOUNTS,
    sequelize,
    modelName: DATABASE_MODELS.PET_OWNER_ACCOUNTS,
  });
  return PetOwnerAccount;
};