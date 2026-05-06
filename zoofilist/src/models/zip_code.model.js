'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class ZipCode extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      ZipCode.belongsTo(models[DATABASE_MODELS.BANNER], {
        foreignKey: 'bannerId',
        as: 'banner',
        onDelete: 'CASCADE',
      });
    }
  }
  ZipCode.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    bannerId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    zipCode: {
      type: DataTypes.STRING,
      allowNull: null
    }
  }, {
    tableName: DATABASE_TABLES.ZIP_CODE,
    sequelize,
    modelName: DATABASE_MODELS.ZIP_CODE,
  });
  return ZipCode;
};