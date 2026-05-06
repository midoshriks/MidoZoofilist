'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PetTypeTranslation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PetTypeTranslation.belongsTo(models.PetType, {
        foreignKey: 'petTypeId',
        as: 'petType',
      });
      PetTypeTranslation.belongsTo(models.SupportedLanguageModel, {
        foreignKey: 'languageCode',
        targetKey: 'languageCode',
        as: 'language',
      })
    }
  }
  PetTypeTranslation.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    petTypeId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    languageCode: DataTypes.STRING
  }, {
    tableName: 'pet_type_translations',
    sequelize,
    modelName: 'PetTypeTranslation',
  });
  return PetTypeTranslation;
};