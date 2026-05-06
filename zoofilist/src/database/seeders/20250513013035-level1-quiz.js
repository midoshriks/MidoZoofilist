'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    await queryInterface.bulkInsert('quiz_questions', [
      {
        questionText: 'What is the main purpose of a leash when walking a dog?',
        answer1: 'To provide comfort',
        answer2: 'To control the dog and ensure its safety',
        answer3: 'To make the dog look stylish',
        answer4: 'To exercise the dog',
        correctAnswer: 'answer2',
        imageUrl: "https://ik.imagekit.io/nijuxhsnp/quiz/sick-cat-with-thermometer-lies-pillow-kitten-with-high-temperature-cartoon-character-fever-influenza-symptom-pet-with-cold-isolated-white%201.svg",
      },
      {
        questionText: 'How often should a cat’s litter box be cleaned?',
        answer1: 'Once a month',
        answer2: 'Once a week',
        answer3: 'Every day',
        answer4: 'Twice a month',
        correctAnswer: 'answer3',
        imageUrl: "https://ik.imagekit.io/nijuxhsnp/quiz/cartoon-cute-grey-cat-sleeping-pillow%201.svg",
      },
      {
        questionText: 'What is the normal body temperature range for most pets like dogs and cats?',
        answer1: '90-95°F',
        answer2: '96-99°F',
        answer3: '100-102.5°F',
        answer4: '105-110°F',
        correctAnswer: 'answer3',
        imageUrl: "https://ik.imagekit.io/nijuxhsnp/quiz/Group%205.svg",
      },
      {
        questionText: 'What is the first thing you should do if a pet shows signs of illness?',
        answer1: 'Ignore it and hope it gets better',
        answer2: 'Consult a veterinarian',
        answer3: 'Give the pet some food',
        answer4: 'Take the pet for a walk',
        correctAnswer: 'answer2',
        imageUrl: "https://ik.imagekit.io/nijuxhsnp/quiz/pet-food-dog-cat-food-bowl-packaging-advertising-vector-illustration-flat-trendy-style%201.svg",
      },
      {
        questionText: 'Which of the following foods is safe for dogs to eat?',
        answer1: 'Chocolate',
        answer2: 'Grapes',
        answer3: 'Carrots',
        answer4: 'Onions',
        correctAnswer: 'answer3',
        imageUrl: "https://ik.imagekit.io/nijuxhsnp/quiz/Group-1.svg",
      },
      {
        questionText: 'How often should a pet’s water bowl be refilled?',
        answer1: 'Once a week',
        answer2: 'Every other day',
        answer3: 'Once a day',
        answer4: 'Whenever it looks empty',
        correctAnswer: 'answer3',
        imageUrl: "https://ik.imagekit.io/nijuxhsnp/quiz/Group-3.svg",
      },
      {
        questionText: 'What is the recommended method for approaching a strange dog?',
        answer1: 'Running towards it',
        answer2: 'Extending your hand slowly and letting it sniff you',
        answer3: 'Yelling at it',
        answer4: 'Ignoring it completely',
        correctAnswer: 'answer2',
        imageUrl: "https://ik.imagekit.io/nijuxhsnp/quiz/sick-cat-with-thermometer-lies-pillow-kitten-with-high-temperature-cartoon-character-fever-influenza-symptom-pet-with-cold-isolated-white%201.svg",
      },
      {
        questionText: 'How often should you groom a long-haired cat?',
        answer1: 'Once a month',
        answer2: 'Every other week',
        answer3: 'Every day',
        answer4: 'Twice a year',
        correctAnswer: 'answer3',
        imageUrl: "https://ik.imagekit.io/nijuxhsnp/quiz/Group-4.svg",
      },
      {
        questionText: 'What should you do if a dog is aggressive towards you?',
        answer1: 'Yell at the dog',
        answer2: 'Run away quickly',
        answer3: 'Remain calm and avoid eye contact',
        answer4: 'Try to pet the dog',
        correctAnswer: 'answer3',
        imageUrl: "https://ik.imagekit.io/nijuxhsnp/quiz/Group.svg",
      },
      {
        questionText: 'What is a common sign of stress in cats?',
        answer1: 'Purring loudly',
        answer2: 'Eating more food',
        answer3: 'Hiding or being unusually aggressive',
        answer4: 'Sleeping peacefully',
        correctAnswer: 'answer3',
        imageUrl: "https://ik.imagekit.io/nijuxhsnp/quiz/Group-5.svg",
      },
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('quiz_questions', null, {});
  }
};
