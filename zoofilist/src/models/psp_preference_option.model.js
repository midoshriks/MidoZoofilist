'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PspPreferenceOption extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PspPreferenceOption.belongsTo(models[DATABASE_MODELS.PSP_PREFERENCE], {
        foreignKey: 'preferenceId',
        as: 'preference'
      });

      PspPreferenceOption.hasMany(models[DATABASE_MODELS.PSP_PREFERENCE_SELECTION], {
        foreignKey: 'optionId',
        as: 'selections'
      });
    }
  }
  PspPreferenceOption.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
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
    title: DataTypes.STRING,
    icon: DataTypes.STRING,
    isNeedDescription: DataTypes.BOOLEAN,
    descriptionTitle: DataTypes.STRING,
    order: DataTypes.INTEGER
  }, {
    tableName: DATABASE_TABLES.PSP_PREFERENCE_OPTION,
    sequelize,
    modelName: DATABASE_MODELS.PSP_PREFERENCE_OPTION,
  });
  return PspPreferenceOption;
};