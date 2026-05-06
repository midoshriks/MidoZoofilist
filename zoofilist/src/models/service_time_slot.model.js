'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class ServicesTimeSlot extends Model {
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

      this.hasMany(models[DATABASE_MODELS.PSP_AVAILABILITY_TIME], {
        foreignKey: 'slotId',
        as: 'availabilityTimes'
      });
    }
  }
  ServicesTimeSlot.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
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
    slotTitle: DataTypes.STRING,
    startMinutes: DataTypes.INTEGER,
    endMinutes: DataTypes.INTEGER,
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: DATABASE_TABLES.SERVICES_TIME_SLOT,
    sequelize,
    modelName: DATABASE_MODELS.SERVICES_TIME_SLOT,
  });
  return ServicesTimeSlot;
};