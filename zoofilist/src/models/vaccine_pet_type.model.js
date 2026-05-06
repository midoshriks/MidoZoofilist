'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class VaccinePetType extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      VaccinePetType.belongsTo(models.Vaccine, {
        foreignKey: 'vaccineId',
        as: 'vaccine'
      });
      VaccinePetType.belongsTo(models.PetType, {
        foreignKey: 'petTypeId',
        as: 'petType'
      });
    }
  }
  VaccinePetType.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    vaccineId: DataTypes.INTEGER,
    petTypeId: DataTypes.INTEGER
  }, {
    tableName: 'vaccine_pet_types',
    sequelize,
    modelName: 'VaccinePetType',
    indexes: [
      {
        unique: true,
        fields: ['vaccineId', 'petTypeId']
      }
    ]
  });
  return VaccinePetType;
};