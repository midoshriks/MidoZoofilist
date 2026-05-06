'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class Breed extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Breed.hasMany(models[DATABASE_MODELS.BREED_TRANSLATION], {
        foreignKey: 'breedId',
        as: 'translations',
        onDelete: 'CASCADE',
      });

      Breed.hasOne(models[DATABASE_MODELS.BREED_TRANSLATION], {
        foreignKey: 'breedId',
        as: 'translation',
        onDelete: 'CASCADE',
      });

      Breed.belongsToMany(models[DATABASE_MODELS.PET], {
        through: models[DATABASE_MODELS.PET_BREED],
        foreignKey: 'breedId',
        otherKey: 'petId',
        as: 'pets'
      });

      Breed.belongsTo(models[DATABASE_MODELS.PET_TYPE], {
        foreignKey: 'petTypeId',
        as: 'petTypes',
      });
    }
  }
  Breed.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: DataTypes.STRING,
    petTypeId: DataTypes.INTEGER,
    image: DataTypes.STRING,
    description: DataTypes.TEXT,
    isOther: DataTypes.BOOLEAN
  }, {
    tableName: DATABASE_TABLES.BREED,
    sequelize,
    modelName: DATABASE_MODELS.BREED,
  });
  return Breed;
};