'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PspProfileSectionModel extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PspProfileSectionModel.hasMany(models.PspProfileQuestionModel, {
        foreignKey: 'sectionId',
        as: 'questions',
      });
    }
  }
  
  PspProfileSectionModel.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    title: { type: DataTypes.STRING, allowNull: false },
    subtitle: DataTypes.STRING,
    icon: DataTypes.STRING,
    order: DataTypes.INTEGER
  }, {
    tableName: "psp_profile_sections",
    sequelize,
    modelName: 'PspProfileSectionModel',
    updatedAt: false,
  });
  return PspProfileSectionModel;
};