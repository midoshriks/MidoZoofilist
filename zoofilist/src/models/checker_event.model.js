'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class CheckerEvent extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      CheckerEvent.belongsTo(models[DATABASE_MODELS.PSP_CHECKER], {
        foreignKey: 'checkerId',
        as: 'events'
      });
    }
  }
  CheckerEvent.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    checkerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_TABLES.PSP_CHECKER, // Table name (usually pluralized by Sequelize)
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    eventId: DataTypes.STRING,
    event: DataTypes.STRING,
    data: DataTypes.JSON
  }, {
    tableName: DATABASE_TABLES.CHECKER_EVENT,
    sequelize,
    modelName: DATABASE_MODELS.CHECKER_EVENT,
  });
  return CheckerEvent;
};