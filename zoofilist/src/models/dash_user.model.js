'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class DashUserModel extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // DashUserModel.belongsTo(models.RoleModel)
      DashUserModel.belongsTo(models.DashRoleModel, {
        foreignKey: 'roleId',
        as: 'role',
      });
    }
  }
  DashUserModel.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING },
    isEmailVerified: { type: DataTypes.BOOLEAN, defaultValue: false },
    token: DataTypes.TEXT,
    roleId: { type: DataTypes.INTEGER, allowNull: false },
    failedAttempts: { type: DataTypes.INTEGER, defaultValue: 0 },
    active: { type: DataTypes.BOOLEAN, defaultValue: false },
    locked: { type: DataTypes.BOOLEAN, defaultValue: false },
  }, {
    tableName: 'dash_users',
    updatedAt: false,
    sequelize,
    modelName: 'DashUserModel',
  });
  return DashUserModel;
};