'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('psp_answers', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      pspQuizId: {
        type: Sequelize.INTEGER,
        references: { model: 'psp_quizzes', key: 'id' },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      questionId: {
        type: Sequelize.INTEGER,
        references: { model: 'quiz_questions', key: 'id' },
        onDelete: 'CASCADE', 
        onUpdate: 'CASCADE'
      },
      answerNumber: {
        type: Sequelize.ENUM('answer1', 'answer2', 'answer3', 'answer4')
      },
      status: {
        type: Sequelize.ENUM('pending', 'correct', 'pass', 'false'),
        defaultValue: 'pending'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('psp_answers');
  }
};