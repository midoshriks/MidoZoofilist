'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PspPreferenceSection extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // Section ↔ Preferences (M:N) through PreferenceGroup
      this.belongsToMany(models[DATABASE_MODELS.PSP_PREFERENCE], {
        through: models[DATABASE_MODELS.PREFERENCE_GROUP],
        foreignKey: 'sectionId',
        otherKey: 'preferenceId',
        as: 'preferences'
      });


      // Section ↔ Preferences (1:N) for psp profile
      this.hasMany(models[DATABASE_MODELS.PSP_PREFERENCE], {
        foreignKey: 'sectionId',
        as: 'pspPreferences'
      });

      // PSP_PREFERENCE_SECTION ↔ PSP (M:N)
      this.belongsToMany(models[DATABASE_MODELS.PSP_ACCOUNT], {
        through: models[DATABASE_MODELS.PREFERENCE_SECTION], // join table
        foreignKey: 'sectionId',
        otherKey: 'pspId',
        as: 'pspAccounts'
      });

      // PSP Preference Section ↔ Preference Section (1:1)
      this.hasOne(models[DATABASE_MODELS.PREFERENCE_SECTION], {
        foreignKey: 'sectionId',
        as: 'sectionStatus'
      });


      // Section ↔ Service (1:N)
      this.belongsTo(models[DATABASE_MODELS.SERVICE], {
        foreignKey: 'serviceId',
        as: 'service'
      });


    }
  }
  PspPreferenceSection.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    serviceId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_MODELS.SERVICE,
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    icon: DataTypes.STRING,
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    order: {
      type: DataTypes.INTEGER,
      defaultValue: 100
    }
  }, {
    tableName: DATABASE_TABLES.PSP_PREFERENCE_SECTION,
    sequelize,
    modelName: DATABASE_MODELS.PSP_PREFERENCE_SECTION,
  });
  return PspPreferenceSection;
};