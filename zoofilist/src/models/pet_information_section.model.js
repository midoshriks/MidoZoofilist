'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PetInformationSection extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // A section has many translations
      PetInformationSection.hasMany(models[DATABASE_MODELS.PET_INFORMATION_SECTION_TRANSLATION], {
        foreignKey: 'sectionId',
        as: 'translations',
        onDelete: 'CASCADE'

      });

      // A section has a translation
      PetInformationSection.hasOne(models[DATABASE_MODELS.PET_INFORMATION_SECTION_TRANSLATION], {
        foreignKey: 'sectionId',
        as: 'translation',
        onDelete: 'CASCADE'

      });

      // Info fields
      PetInformationSection.hasMany(models[DATABASE_MODELS.PET_ADDITIONAL_INFORMATION], {
        foreignKey: 'sectionId',
        as: 'informations',
        onDelete: 'CASCADE'
      });



      // Pet types
      PetInformationSection.belongsToMany(models[DATABASE_MODELS.PET_TYPE], {
        through: models[DATABASE_MODELS.PET_SECTION_PET_TYPE],
        foreignKey: 'sectionId',
        otherKey: 'petTypeId',
        as: 'petTypes'
      });


      PetInformationSection.hasMany(models[DATABASE_MODELS.PET_SECTION_PET_TYPE], {
        foreignKey: 'sectionId',
        as: 'petTypeRecords'
      });

      // Pets
      PetInformationSection.belongsToMany(models[DATABASE_MODELS.PET], {
        through: models[DATABASE_MODELS.PET_SECTION],
        foreignKey: 'sectionId',
        otherKey: 'petId',
        as: 'pets',
      });


      // Pet Sections
      PetInformationSection.hasMany(models[DATABASE_MODELS.PET_SECTION], {
        foreignKey: 'sectionId',
        as: 'sectionStatuses',
      });

      PetInformationSection.hasOne(models[DATABASE_MODELS.PET_SECTION], {
        foreignKey: 'sectionId',
        as: 'sectionStatus',
      });
    }
  }
  PetInformationSection.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    icon: DataTypes.STRING,
    order: DataTypes.INTEGER,
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  }, {
    tableName: DATABASE_TABLES.PET_INFORMATION_SECTION,
    sequelize,
    modelName: DATABASE_MODELS.PET_INFORMATION_SECTION,
    paranoid: true,          // Enable soft delete
    deletedAt: 'deletedAt',  // Sequelize will manage this column
  });


  // Soft Delete Cascade Hook for dashboard at all
  PetInformationSection.addHook('beforeDestroy', async (section, options) => {
    await sequelize.models[DATABASE_MODELS.PET_ADDITIONAL_INFORMATION].destroy({
      where: { sectionId: section.id },
      individualHooks: true, // Needed to trigger next level cascade
      transaction: options.transaction,
    });


    await sequelize.models[DATABASE_MODELS.PET_ADDITIONAL_INFORMATION_SELECTION].destroy({
      where: { sectionId: section.id },
      individualHooks: true, // Needed to trigger next level cascade
      transaction: options.transaction,
    });
  });

  return PetInformationSection;
};