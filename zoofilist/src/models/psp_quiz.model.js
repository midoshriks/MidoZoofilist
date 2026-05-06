'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PSPQuiz extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PSPQuiz.hasMany(models.PSPAnswer, { foreignKey: 'pspQuizId', as: "answers" });

      PSPQuiz.belongsTo(models.PSPAccount, {
        foreignKey: 'pspId',
        as: 'psp'
      });
    }
  }
  PSPQuiz.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    pspId: DataTypes.INTEGER,
    totalQuestions: DataTypes.INTEGER,
    score: DataTypes.INTEGER,
    status: {
      type: DataTypes.ENUM('pending', 'pass', 'failed'),
      defaultValue: 'pending'
    }
  }, {
    tableName: "psp_quizzes",
    sequelize,
    modelName: 'PSPQuiz'
  });
  return PSPQuiz;
};