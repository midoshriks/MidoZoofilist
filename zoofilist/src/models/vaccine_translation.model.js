'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class VaccineTranslation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      VaccineTranslation.belongsTo(models.Vaccine, {
        foreignKey: 'vaccineId',
        as: 'vaccine'
      });

      VaccineTranslation.belongsTo(models.SupportedLanguageModel, {
        foreignKey: 'languageCode',
        targetKey: 'languageCode',
        as: 'language',
      });
    }
  }
  VaccineTranslation.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    vaccineId: DataTypes.INTEGER,
    title: DataTypes.STRING,
    description: DataTypes.TEXT,
    languageCode: DataTypes.STRING
  }, {
    tableName: 'vaccine_translations',
    sequelize,
    modelName: 'VaccineTranslation',
    indexes: [
      {
        unique: true,
        fields: ['vaccineId', 'language_code']
      }
    ]
  });
  return VaccineTranslation;
};