'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PspPreference extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {

      // Preferences belong to many sections through groups
      PspPreference.belongsToMany(models[DATABASE_MODELS.PSP_PREFERENCE_SECTION], {
        through: models[DATABASE_MODELS.PREFERENCE_GROUP],
        foreignKey: 'preferenceId',
        otherKey: 'sectionId',
        as: 'sections'
      });


      PspPreference.hasMany(models[DATABASE_MODELS.PREFERENCE_GROUP], {
        foreignKey: 'preferenceId',
        as: 'sectionRecords'
      });

      PspPreference.hasMany(models[DATABASE_MODELS.PSP_PREFERENCE_OPTION], {
        foreignKey: 'preferenceId',
        as: 'options'
      });

      PspPreference.hasMany(models[DATABASE_MODELS.PSP_PREFERENCE_SELECTION], {
        foreignKey: 'preferenceId',
        as: 'selections'
      });

      PspPreference.belongsTo(models[DATABASE_MODELS.PSP_PREFERENCE_SECTION], {
        foreignKey: 'sectionId',
        as: 'section'
      });
    }
  }
  PspPreference.init({
    /**
     * if sectionId is null, this preference is connected to services by preference groups
     * else, this preference is directly connected to a section for psp preferences (profile)
     */
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    sectionId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_MODELS.PSP_PREFERENCE_SECTION,
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    icon: DataTypes.STRING,
    isMandatory: DataTypes.BOOLEAN,
    hasOptions: DataTypes.BOOLEAN,
    isSingleSelection: DataTypes.BOOLEAN,
    inputFieldType: DataTypes.STRING,
    order: {
      type: DataTypes.INTEGER,
      field: '`order`', // wrap in backticks to escape SQL keyword
      defaultValue: 100
    },
    groupId: DataTypes.INTEGER
  }, {
    tableName: DATABASE_TABLES.PSP_PREFERENCE,
    sequelize,
    modelName: DATABASE_MODELS.PSP_PREFERENCE,
  });
  return PspPreference;
};