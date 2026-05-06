
'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PreferenceGroup extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PreferenceGroup.belongsTo(models[DATABASE_MODELS.PSP_PREFERENCE_SECTION], {
        foreignKey: 'sectionId',
        as: 'section'
      });

      PreferenceGroup.belongsTo(models[DATABASE_MODELS.PSP_PREFERENCE], {
        foreignKey: 'preferenceId',
        as: 'preference'
      });
    }
  }
  PreferenceGroup.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    serviceId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_MODELS.SERVICE,
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    sectionId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_MODELS.PSP_PREFERENCE_SECTION,
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    preferenceId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_MODELS.PSP_PREFERENCE,
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    }
  }, {
    tableName: DATABASE_TABLES.PREFERENCE_GROUP,
    sequelize,
    modelName: DATABASE_MODELS.PREFERENCE_GROUP,
  });
  return PreferenceGroup;
};