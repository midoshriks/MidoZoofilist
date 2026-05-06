'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PetAdditionalInformation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // Each additional info field belongs to a section
      PetAdditionalInformation.belongsTo(models.PetInformationSection, {
        foreignKey: 'sectionId',
        as: 'section',
        onDelete: 'CASCADE'

      });


      // Each additional info field belongs to a pet type
      PetAdditionalInformation.belongsTo(models.PetType, {
        foreignKey: 'petTypeId',
        as: 'petType',
        onDelete: 'CASCADE'

      });

      // An info field has many options (for dropdowns, checkboxes, etc.)
      PetAdditionalInformation.hasMany(models.PetAdditionalInformationOption, {
        foreignKey: 'infoId',
        as: 'options',
        onDelete: 'CASCADE'

      });

      // An info field has many selections (user's choices)
      PetAdditionalInformation.hasMany(models.PetAdditionalInformationSelection, {
        foreignKey: 'infoId',
        as: 'selections',
        onDelete: 'CASCADE'

      });

      // An info field has many translations
      PetAdditionalInformation.hasMany(models.PetAdditionalInformationTranslation, {
        foreignKey: 'additionalInfoId',
        as: 'translations',
        onDelete: 'CASCADE'

      });

      // A section has a translation
      PetAdditionalInformation.hasOne(models.PetAdditionalInformationTranslation, {
        foreignKey: 'additionalInfoId',
        as: 'translation',
        onDelete: 'CASCADE'

      });
    }
  }
  PetAdditionalInformation.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    sectionId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_MODELS.PET_INFORMATION_SECTION, // Assuming the model name is PetOwners
        key: 'id'
      }
    },
    petTypeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_MODELS.PET_TYPE, // Assuming the model name is PetOwners
        key: 'id'
      }
    },
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    textViewPlaceholder: DataTypes.STRING,
    icon: DataTypes.STRING,
    isMandatory: DataTypes.BOOLEAN,
    hasOptions: DataTypes.BOOLEAN,
    isSingleSelection: DataTypes.BOOLEAN,
    inputFieldType: DataTypes.STRING,
    order: DataTypes.INTEGER,
  }, {
    tableName: "pet_additional_informations",
    sequelize,
    modelName: 'PetAdditionalInformation',
    paranoid: true,          // Enable soft delete
    deletedAt: 'deletedAt',  // Sequelize will manage this column
  });


  // Soft Delete Cascade Hook for dashboard at all
  PetAdditionalInformation.addHook('beforeDestroy', async (info, options) => {
    await sequelize.models[DATABASE_MODELS.PET_ADDITIONAL_INFORMATION_OPTION].destroy({
      where: { infoId: info.id }, // ✅ Correct field
      individualHooks: true, // Optional: if PetAdditionalInformationOption has its own hooks
      transaction: options.transaction,
    });


    await sequelize.models[DATABASE_MODELS.PET_ADDITIONAL_INFORMATION_SELECTION].destroy({
      where: { infoId: info.id }, // ✅ Correct field
      individualHooks: true, // Needed to trigger next level cascade
      transaction: options.transaction,
    });
  })

  return PetAdditionalInformation;
};