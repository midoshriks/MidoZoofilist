'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PspProfileModel extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PspProfileModel.belongsTo(models.PspProfileQuestionModel,
        {
          foreignKey: 'questionId',
          as: 'question'
        });
      PspProfileModel.belongsTo(models.PspProfileOptionModel,
        {
          foreignKey: 'optionId',
          as: 'option'
        });
        
      PspProfileModel.belongsTo(models.PSPAccount, {
        foreignKey: 'pspId',
        as: 'psp'
      });
    }
  }
  PspProfileModel.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    pspId: { type: DataTypes.INTEGER, allowNull: false },
    questionId: { type: DataTypes.INTEGER, allowNull: false },
    optionId: { type: DataTypes.INTEGER }, // optional if hasOptions is true
    description: { type: DataTypes.TEXT },
  }, {
    tableName: "psp_profiles",
    sequelize,
    modelName: 'PspProfileModel',
    updatedAt: false,
    indexes: [
      {
        unique: true,
        fields: ['pspId', 'questionId', 'optionId']
      }
    ]
  });
  return PspProfileModel;
};