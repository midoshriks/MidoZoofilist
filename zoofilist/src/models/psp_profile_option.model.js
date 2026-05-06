'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PspProfileOptionModel extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PspProfileOptionModel.belongsTo(models.PspProfileQuestionModel, {
        foreignKey: 'questionId',
        as: 'question',
      });
    }
  }
  PspProfileOptionModel.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    questionId: DataTypes.INTEGER,
    optionText: { type: DataTypes.STRING, allowNull: false },
    isNeedDescription: { type: DataTypes.BOOLEAN, defaultValue: false },
    descriptionTitle: { type: DataTypes.STRING }, // optional
    order: DataTypes.INTEGER
  }, {
    tableName: "psp_profile_options",
    sequelize,
    modelName: 'PspProfileOptionModel',
    updatedAt: false,
  });
  return PspProfileOptionModel;
};