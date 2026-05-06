'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PetAdditionalInformationOptionTranslation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // Each option translation belongs to an option
      PetAdditionalInformationOptionTranslation.belongsTo(models.PetAdditionalInformationOption, {
        foreignKey: 'optionId',
        as: 'option',
        onDelete: 'CASCADE'
      });

      // Each translation belongs to a language
      PetAdditionalInformationOptionTranslation.belongsTo(models.SupportedLanguageModel, {
        foreignKey: 'languageCode',
        targetKey: 'languageCode',
        as: 'language',
        onDelete: 'CASCADE'
      })
    }
  }
  PetAdditionalInformationOptionTranslation.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    optionId: DataTypes.INTEGER,
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    textViewPlaceholder: DataTypes.STRING,
    descriptionLabel: DataTypes.STRING,
    languageCode: DataTypes.STRING
  }, {
    tableName: 'pet_additional_information_option_translations',
    sequelize,
    modelName: 'PetAdditionalInformationOptionTranslation',
  });
  return PetAdditionalInformationOptionTranslation;
};