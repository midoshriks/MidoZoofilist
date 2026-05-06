'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class WeightRangeTranslation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      WeightRangeTranslation.belongsTo(models.WeightRange, {
        foreignKey: 'weightRangeId',
        as: 'weightRange',
      });
      WeightRangeTranslation.belongsTo(models.SupportedLanguageModel, {
        foreignKey: 'languageCode',
        targetKey: 'languageCode',
        as: 'language',
      });
    }
  }
  WeightRangeTranslation.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    weightRangeId: DataTypes.INTEGER,
    title: DataTypes.STRING,
    languageCode: DataTypes.STRING
  }, {
    tableName: 'weight_range_translations',
    sequelize,
    modelName: 'WeightRangeTranslation',
    indexes: [
      {
        unique: true,
        fields: ['languageCode', 'language_code']
      }
    ]
  });
  return WeightRangeTranslation;
};