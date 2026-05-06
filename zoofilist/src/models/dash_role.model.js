'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class DashRoleModel extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      DashRoleModel.hasMany(models[DATABASE_MODELS.DASH_USER], {
        foreignKey: 'roleId',
        as: 'users',
      });
    }
  }
  DashRoleModel.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: DataTypes.STRING
  }, {
    tableName: DATABASE_TABLES.DASH_ROLE,
    sequelize,
    modelName: DATABASE_MODELS.DASH_ROLE,
    updatedAt: false,
  });
  return DashRoleModel;
};
