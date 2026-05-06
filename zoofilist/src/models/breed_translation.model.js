'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class BreedTranslation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      BreedTranslation.belongsTo(models[DATABASE_MODELS.BREED], {
        foreignKey: 'breedId',
        as: 'breed',
        onDelete: 'CASCADE',
      });

      BreedTranslation.belongsTo(models[DATABASE_MODELS.SUPPORTED_LANGUAGE], {
        foreignKey: 'languageCode',
        targetKey: 'languageCode',
        as: 'language',
      })
    }
  }
  BreedTranslation.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: DataTypes.STRING,
    description: DataTypes.TEXT,
    languageCode: DataTypes.STRING,
    breedId: DataTypes.INTEGER
  }, {
    tableName: DATABASE_TABLES.BREED_TRANSLATION,
    sequelize,
    modelName: DATABASE_MODELS.BREED_TRANSLATION,
  });
  return BreedTranslation;
};