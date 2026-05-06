'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PetSection extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  PetSection.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    petId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_MODELS.PET, // Assuming the model name is PetOwners
        key: 'id'
      }
    },
    sectionId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_MODELS.PET_INFORMATION_SECTION, // Assuming the model name is PetOwners
        key: 'id'
      }
    },
    sectionStatus: {
      type: DataTypes.ENUM('complete', 'incomplete'),
      defaultValue: 'incomplete'
    }
  }, {
    tableName: DATABASE_TABLES.PET_SECTION,
    sequelize,
    modelName: DATABASE_MODELS.PET_SECTION,
    indexes: [
      {
        unique: true,
        fields: ['petId', 'sectionId']
      }
    ]
  });
  return PetSection;
};