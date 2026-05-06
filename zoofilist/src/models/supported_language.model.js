'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SupportedLanguageModel extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  SupportedLanguageModel.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    languageName: DataTypes.STRING,
    languageCode: DataTypes.STRING,
    icon: DataTypes.STRING
  }, {
    tableName: 'supported_languages',
    sequelize,
    modelName: 'SupportedLanguageModel',
    updatedAt: false,
  });
  return SupportedLanguageModel;
};