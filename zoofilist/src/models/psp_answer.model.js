'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PSPAnswer extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PSPAnswer.belongsTo(models.PSPQuiz, {
        foreignKey: 'pspQuizId', as: "quiz"
      });
      PSPAnswer.belongsTo(models.QuizQuestion, {
        foreignKey: 'questionId', as: "question"
      });
    }
  }
  PSPAnswer.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    pspQuizId: DataTypes.INTEGER,
    questionId: DataTypes.INTEGER,
    answerNumber:  {
      type: DataTypes.ENUM('answer1', 'answer2', 'answer3', 'answer4')
    },
    status: {
      type: DataTypes.ENUM('pending', 'correct', 'pass', 'false'),
      defaultValue: 'pending'
    }
  }, {
    tableName: "psp_answers",
    sequelize,
    modelName: 'PSPAnswer'
  });
  return PSPAnswer;
};