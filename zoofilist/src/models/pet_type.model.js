'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PetType extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // For getting one translation (by language code)
      PetType.hasMany(models.PetTypeTranslation, {
        foreignKey: 'petTypeId',
        as: 'translations',
        onDelete: 'CASCADE',
      });
      PetType.hasOne(models.PetTypeTranslation, {
        foreignKey: 'petTypeId',
        as: 'translation', // this is for single translation
        onDelete: 'CASCADE',
      });
      PetType.hasMany(models.WeightRange, {
        foreignKey: 'petTypeId',
        as: 'weightRanges',
        onDelete: 'CASCADE',
      });
      PetType.hasMany(models.Breed, {
        foreignKey: 'petTypeId',
        as: 'breeds',
        onDelete: 'CASCADE',
      });
      // A pet type has many pets
      PetType.hasMany(models.Pet, {
        foreignKey: 'petTypeId',
        as: 'breedRecords',
      });

      // A pet type has many vaccines
      PetType.belongsToMany(models[DATABASE_MODELS.VACCINE], {
        through: models.VaccinePetType,
        foreignKey: 'petTypeId',
        otherKey: 'vaccineId',
        as: 'vaccines'
      });

      PetType.hasMany(models.VaccinePetType, {
        foreignKey: 'petTypeId',
        as: 'vaccineRecords'
      });



      PetType.belongsToMany(models[DATABASE_MODELS.PET_INFORMATION_SECTION], {
        through: models[DATABASE_MODELS.PET_SECTION_PET_TYPE],
        foreignKey: 'petTypeId',
        otherKey: 'sectionId',
        as: 'sections'
      });


    }
  }
  PetType.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: DataTypes.STRING,
    image: DataTypes.STRING,
    isAvailable: DataTypes.BOOLEAN
  }, {
    tableName: DATABASE_TABLES.PET_TYPE,
    sequelize,
    modelName: DATABASE_MODELS.PET_TYPE,
  });
  return PetType;
};