'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PetAdditionalInformationSelection extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PetAdditionalInformationSelection.belongsTo(models.PetAdditionalInformation, {
        foreignKey: 'infoId',
        as: 'information',
        onDelete: 'CASCADE'

      });

      PetAdditionalInformationSelection.belongsTo(models.PetAdditionalInformationOption, {
        foreignKey: 'optionId',
        as: 'option',
        onDelete: 'CASCADE'

      });

      PetAdditionalInformationSelection.belongsTo(models.Pet, {
        foreignKey: 'petId',
        as: 'pet',
        onDelete: 'CASCADE'

      });
    }
  }
  PetAdditionalInformationSelection.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    sectionId: DataTypes.INTEGER,
    infoId: DataTypes.INTEGER,
    optionId: DataTypes.INTEGER,
    petId: DataTypes.INTEGER,
    description: DataTypes.TEXT
  }, {
    tableName: 'pet_additional_information_selections',
    sequelize,
    modelName: 'PetAdditionalInformationSelection',
    paranoid: true,          // Enable soft delete
    deletedAt: 'deletedAt',  // Sequelize will manage this column
  });
  return PetAdditionalInformationSelection;
};