'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PetInformationSectionTranslation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // Each translation belongs to a section
      PetInformationSectionTranslation.belongsTo(models.PetInformationSection, {
        foreignKey: 'sectionId',
        as: 'section',
        onDelete: 'CASCADE'

      });

      // Each translation belongs to a language
      PetInformationSectionTranslation.belongsTo(models.SupportedLanguageModel, {
        foreignKey: 'languageCode',
        targetKey: 'languageCode',
        as: 'language',
        onDelete: 'CASCADE'

      })
    }
  }
  PetInformationSectionTranslation.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    sectionId: DataTypes.INTEGER,
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    languageCode: DataTypes.STRING
  }, {
    tableName: "pet_information_section_translations",
    sequelize,
    modelName: 'PetInformationSectionTranslation',
  });
  return PetInformationSectionTranslation;
};