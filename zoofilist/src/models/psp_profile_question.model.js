'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PspProfileQuestionModel extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      PspProfileQuestionModel.belongsTo(models.PspProfileSectionModel, {
        foreignKey: 'sectionId',
        as: 'section',
      });
      PspProfileQuestionModel.hasMany(models.PspProfileOptionModel, {
        foreignKey: 'questionId',
        as: 'options',
      });
    }
  }
  PspProfileQuestionModel.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    sectionId: DataTypes.INTEGER,
    title: DataTypes.STRING,
    icon: DataTypes.STRING,
    questionText: { type: DataTypes.STRING, allowNull: false },
    isMandatory: { type: DataTypes.BOOLEAN, defaultValue: false },
    hasOptions: { type: DataTypes.BOOLEAN, defaultValue: false },
    isSingleSelection: { type: DataTypes.BOOLEAN },
    inputFieldType: { type: DataTypes.STRING }, // e.g., text, number, date
    order: DataTypes.INTEGER

  }, {
    tableName: "psp_profile_questions",
    sequelize,
    modelName: 'PspProfileQuestionModel',
    updatedAt: false,
  });
  return PspProfileQuestionModel;
};