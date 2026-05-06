'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class AppNotification extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // AppNotification.belongsTo(models[DATABASE_MODELS.PSP_ACCOUNT], {
      //   foreignKey: 'userId',
      //   constraints: false,
      //   as: 'psp'
      // });

      // AppNotification.belongsTo(models[DATABASE_MODELS.PET_OWNER_ACCOUNTS], {
      //   foreignKey: 'userId',
      //   constraints: false,
      //   as: 'owner'
      // });

      AppNotification.belongsTo(models[DATABASE_MODELS.PSP_ACCOUNT], {
        foreignKey: 'notificationAbleId',
        constraints: false,
        as: 'psp'
      });

      AppNotification.belongsTo(models[DATABASE_MODELS.PET_OWNER_ACCOUNTS], {
        foreignKey: 'notificationAbleId',
        constraints: false,
        as: 'owner'
      });

    }
  }
  AppNotification.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    notificationAbleType: {
      type: DataTypes.ENUM('PSP', 'PetOwner'),
      allowNull: true
    },
    notificationAbleId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    language: DataTypes.STRING,
    icon: DataTypes.STRING,
    title: DataTypes.STRING,
    body: DataTypes.STRING,
    type: DataTypes.STRING,
    payload: DataTypes.JSON,
    externalLink: DataTypes.STRING,
    isPublic: DataTypes.BOOLEAN,
    readAt: DataTypes.DATE,
    sentAt: DataTypes.DATE
  }, {
    tableName: DATABASE_TABLES.APP_NOTIFICATION,
    sequelize,
    modelName: DATABASE_MODELS.APP_NOTIFICATION,
  });

  // AppNotification.prototype.getUser = function () {
  //   return this.app === 'PSP' ? this.getPsp() : this.getPetOwner();
  // };

  AppNotification.prototype.getUser = function () {
    return this.notificationAbleType === 'PSP' ? this.getPsp() : this.getOwner();
  };

  return AppNotification;
};