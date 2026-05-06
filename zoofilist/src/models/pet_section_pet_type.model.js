'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PetSectionPetType extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PetSectionPetType.belongsTo(models[DATABASE_MODELS.PET_INFORMATION_SECTION], {
        foreignKey: 'sectionId',
        as: 'section'
      });

      PetSectionPetType.belongsTo(models[DATABASE_MODELS.PET_TYPE], {
        foreignKey: 'petTypeId',
        as: 'petType'
      });

    }
  }
  PetSectionPetType.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    sectionId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_MODELS.PET_INFORMATION_SECTION, // Assuming the model name is PetOwners
        key: 'id'
      }
    },
    petTypeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_MODELS.PET_TYPE, // Assuming the model name is PetOwners
        key: 'id'
      }
    }
  }, {
    tableName: DATABASE_TABLES.PET_SECTION_PET_TYPE,
    sequelize,
    modelName: DATABASE_MODELS.PET_SECTION_PET_TYPE,
    indexes: [
      {
        unique: true,
        fields: ['sectionId', 'petTypeId']
      }
    ]
  });
  return PetSectionPetType;
};