'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class Vaccine extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.hasMany(models[DATABASE_MODELS.VACCINE_TRANSLATION], {
        foreignKey: 'vaccineId',
        as: 'translations'
      });
      this.hasOne(models[DATABASE_MODELS.VACCINE_TRANSLATION], {
        foreignKey: 'vaccineId',
        as: 'translation'
      });
      this.belongsToMany(models[DATABASE_MODELS.PET_TYPE], {
        through: models.VaccinePetType,
        foreignKey: 'vaccineId',
        as: 'petTypes'
      });

      this.belongsToMany(models[DATABASE_MODELS.PET], {
        through: models[DATABASE_MODELS.PET_VACCINE],
        foreignKey: 'vaccineId',
        as: 'pets'
      });


    }
  }
  Vaccine.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    icon: DataTypes.STRING,
    title: DataTypes.STRING,
    description: DataTypes.TEXT,
    isOther: DataTypes.BOOLEAN,
    // ⬇️ ADD THIS PART (Virtual Field)
    isDeleted: {
      type: DataTypes.VIRTUAL,
      get() {
        return this.deletedAt !== null; // true if soft-deleted
      }
    }
  }, {
    tableName: DATABASE_TABLES.VACCINE,
    sequelize,
    modelName: DATABASE_MODELS.VACCINE,
    paranoid: true,       // <-- this enables soft delete
    deletedAt: 'deletedAt' // <-- this automatically manages deletedAt
  });
  return Vaccine;
};