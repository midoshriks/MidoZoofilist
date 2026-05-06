'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');

module.exports = (sequelize, DataTypes) => {
  class RatingCriteria extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models[DATABASE_MODELS.SERVICE], {
        foreignKey: 'serviceId',
        as: 'service'
      });
    }
  }
  RatingCriteria.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    // serviceId: DataTypes.INTEGER,
    serviceId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_TABLES.SERVICE,
        key: 'id'
      },
      allowNull: false,
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE'
    },
    icon: DataTypes.STRING,
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    position: DataTypes.FLOAT,
    // isActive: DataTypes.BOOLEAN,
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    isOptional: DataTypes.BOOLEAN
  }, {
    tableName: DATABASE_TABLES.RATING_CRITERIA,
    sequelize,
    modelName: DATABASE_MODELS.RATING_CRITERIA,
    // sequelize,
    // modelName: 'RatingCriteria',
  });
  return RatingCriteria;
};