'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class WeightRange extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // For getting one translation (by language code)
      WeightRange.hasMany(models.WeightRangeTranslation, {
        foreignKey: 'weightRangeId',
        as: 'translations',
        onDelete: 'CASCADE',
      });
      WeightRange.hasOne(models.WeightRangeTranslation, {
        foreignKey: 'weightRangeId',
        as: 'translation', // this is for single translation
        onDelete: 'CASCADE',
      });

      WeightRange.belongsTo(models.PetType, {
        foreignKey: 'petTypeId',
        as: 'petType',
        onDelete: 'CASCADE',
      });

      WeightRange.hasMany(models.Pet, {
        foreignKey: 'weightRangeId',
        as: 'pets'
      });
    }
  }
  WeightRange.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    petTypeId: DataTypes.INTEGER,
    image: DataTypes.STRING,
    from: DataTypes.FLOAT,
    to: DataTypes.FLOAT,
    title: DataTypes.STRING,
    isAvailable: DataTypes.BOOLEAN
  }, {
    tableName: 'weight_ranges',
    sequelize,
    modelName: 'WeightRange',
  });
  return WeightRange;
};