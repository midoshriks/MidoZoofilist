'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PreferenceSection extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PreferenceSection.belongsTo(models[DATABASE_MODELS.PSP_PREFERENCE_SECTION], {
        foreignKey: 'sectionId',
        as: 'section'
      });

      PreferenceSection.belongsTo(models[DATABASE_MODELS.PSP_SERVICE], {
        foreignKey: 'serviceId',
        as: 'service'
      });

      PreferenceSection.belongsTo(models[DATABASE_MODELS.PSP_ACCOUNT], {
        foreignKey: 'pspId',
        as: 'psp'
      });
    }
  }
  PreferenceSection.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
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
    sectionStatus: {
      type: DataTypes.ENUM('complete', 'incomplete'),
      defaultValue: 'incomplete'
    }
  }, {
    tableName: DATABASE_TABLES.PREFERENCE_SECTION,
    sequelize,
    modelName: DATABASE_MODELS.PREFERENCE_SECTION,
  });
  return PreferenceSection;
};