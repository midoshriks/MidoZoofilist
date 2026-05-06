'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PetAdditionalInformationTranslation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // Each translation belongs to an info field
      PetAdditionalInformationTranslation.belongsTo(models.PetAdditionalInformation, {
        foreignKey: 'additionalInfoId',
        as: 'informationField',
        onDelete: 'CASCADE'

      });

       // Each translation belongs to a language
      PetAdditionalInformationTranslation.belongsTo(models.SupportedLanguageModel, {
        foreignKey: 'languageCode',
        targetKey: 'languageCode',
        as: 'language',
        onDelete: 'CASCADE'

      })

    }
  }
  PetAdditionalInformationTranslation.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    additionalInfoId: DataTypes.INTEGER,
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    textViewPlaceholder: DataTypes.STRING,
    languageCode: DataTypes.STRING
  }, {
    tableName: 'pet_additional_information_translations',
    sequelize,
    modelName: 'PetAdditionalInformationTranslation',
  });
  return PetAdditionalInformationTranslation;
};