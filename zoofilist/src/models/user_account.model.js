'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class UserAccount extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      UserAccount.belongsTo(models.SupportedLanguageModel, {
        foreignKey: 'languageCode',
        targetKey: 'languageCode',
        as: 'language',
      }),
      UserAccount.hasOne(models.PSPAccount, {
        foreignKey: 'userId',
        as: 'psp'
      });
      UserAccount.hasOne(models.PetOwnerAccount, {
        foreignKey: 'userId',
        as: 'owner'
      });
    }
  }
  UserAccount.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    email: DataTypes.STRING,
    phoneNumber: DataTypes.STRING,
    password: DataTypes.STRING,
    isEmailVerified: DataTypes.BOOLEAN,
    isPhoneVerified: DataTypes.BOOLEAN,
    accountStatus: {
      type: DataTypes.ENUM('pending', 'active', 'suspended', 'banned', 'verified'),
      defaultValue: 'pending'
    },
    languageCode: DataTypes.STRING,
    referralCode: DataTypes.STRING,
    isPSP: DataTypes.BOOLEAN,
    socialProvider: DataTypes.STRING,
    socialToken: DataTypes.STRING,
    socialId: DataTypes.STRING
  }, {
    tableName: "user_accounts",
    sequelize,
    modelName: 'UserAccount',
    paranoid: true,       // <-- this enables soft delete
    deletedAt: 'deletedAt' // <-- this automatically manages deletedAt
  });
  return UserAccount;
};