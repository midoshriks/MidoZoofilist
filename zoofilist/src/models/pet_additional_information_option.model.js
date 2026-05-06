'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PetAdditionalInformationOption extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
       // Each option belongs to an info field
      PetAdditionalInformationOption.belongsTo(models.PetAdditionalInformation, {
        foreignKey: 'infoId',
        as: 'information',
        onDelete: 'CASCADE'

      });

      // An option has many selections (when users choose this option)
      PetAdditionalInformationOption.hasMany(models.PetAdditionalInformationSelection, {
        foreignKey: 'optionId',
        as: 'selections',
        onDelete: 'CASCADE'

      });

      // An option has many translations
      PetAdditionalInformationOption.hasMany(models.PetAdditionalInformationOptionTranslation, {
        foreignKey: 'optionId',
        as: 'translations',
        onDelete: 'CASCADE'

      });

      // An option has a translation
      PetAdditionalInformationOption.hasOne(models.PetAdditionalInformationOptionTranslation, {
        foreignKey: 'optionId',
        as: 'translation',
        onDelete: 'CASCADE'

      });
    }
  }
  PetAdditionalInformationOption.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    infoId: DataTypes.INTEGER,
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    textViewPlaceholder: DataTypes.STRING,
    descriptionLabel: DataTypes.STRING,
    icon: DataTypes.STRING,
    isNeedDescription: DataTypes.BOOLEAN,
    order: DataTypes.INTEGER
  }, {
    tableName: 'pet_additional_information_options',
    sequelize,
    modelName: 'PetAdditionalInformationOption',
    paranoid: true,          // Enable soft delete
    deletedAt: 'deletedAt',  // Sequelize will manage this column
  });




  // Soft Delete Cascade Hook for dashboard at all
  PetAdditionalInformationOption.addHook('beforeDestroy', async (option, options) => {
    await sequelize.models[DATABASE_MODELS.PET_ADDITIONAL_INFORMATION_SELECTION].destroy({
      where: { optionId: option.id }, // ✅ Correct field
      individualHooks: true, // Needed to trigger next level cascade
      transaction: options.transaction,
    });
  })

  return PetAdditionalInformationOption;
};