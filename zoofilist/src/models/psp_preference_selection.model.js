'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PspPreferenceSelection extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PspPreferenceSelection.belongsTo(models[DATABASE_MODELS.PSP_PREFERENCE_SECTION], {
        foreignKey: 'sectionId',
        as: 'section'
      });

      PspPreferenceSelection.belongsTo(models[DATABASE_MODELS.PSP_PREFERENCE], {
        foreignKey: 'preferenceId',
        as: 'preference'
      });

      PspPreferenceSelection.belongsTo(models[DATABASE_MODELS.PSP_PREFERENCE_OPTION], {
        foreignKey: 'optionId',
        as: 'option'
      });


      PspPreferenceSelection.belongsTo(models[DATABASE_MODELS.PSP_ACCOUNT], {
        foreignKey: 'pspId',
        as: 'psp'
      });
    }
  }
  PspPreferenceSelection.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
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
    serviceId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_MODELS.SERVICE,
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
    },
    optionId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_MODELS.PSP_PREFERENCE_OPTION,
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    pspId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_MODELS.PSP_ACCOUNT,
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    description: DataTypes.STRING
  }, {
    tableName: DATABASE_TABLES.PSP_PREFERENCE_SELECTION,
    sequelize,
    modelName: DATABASE_MODELS.PSP_PREFERENCE_SELECTION,
  });
  return PspPreferenceSelection;
};