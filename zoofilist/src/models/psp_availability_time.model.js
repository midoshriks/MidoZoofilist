'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PSPAvailabilityTime extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models[DATABASE_MODELS.PSP_ACCOUNT], {
        foreignKey: 'pspId',
        as: 'psp'
      });
      this.belongsTo(models[DATABASE_MODELS.SERVICE], {
        foreignKey: 'serviceId',
        as: 'service'
      });
      this.belongsTo(models[DATABASE_MODELS.SERVICES_TIME_SLOT], {
        foreignKey: 'slotId',
        as: 'slot'
      });
    }
  }
  PSPAvailabilityTime.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    pspId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_TABLES.PSP_ACCOUNT,
        key: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE'
    },
    serviceId: {
      type:DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_TABLES.SERVICE,
        key: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE'
    },
    slotId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_TABLES.SERVICES_TIME_SLOT,
        key: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE'
    },
    dayOfWeek: DataTypes.STRING,
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: DATABASE_TABLES.PSP_AVAILABILITY_TIME,
    sequelize,
    modelName: DATABASE_MODELS.PSP_AVAILABILITY_TIME,
  });
  return PSPAvailabilityTime;
};