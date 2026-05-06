'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PetVaccine extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PetVaccine.belongsTo(models.Pet, {
        foreignKey: 'petId',
        as: 'pet'
      });
      PetVaccine.belongsTo(models.Vaccine, {
        foreignKey: 'vaccineId',
        as: 'vaccine'
      });
    }
  }
  PetVaccine.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    petId: DataTypes.INTEGER,
    vaccineId: DataTypes.INTEGER,
    otherVaccine: DataTypes.STRING,
    takenDate: DataTypes.DATE,
    notes: DataTypes.STRING
  }, {
    tableName: DATABASE_TABLES.PET_VACCINES,
    sequelize,
    modelName: DATABASE_MODELS.PET_VACCINE,
    indexes: []
  });
  return PetVaccine;
};