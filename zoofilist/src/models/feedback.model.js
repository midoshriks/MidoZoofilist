'use strict';
const {
  Model
} = require('sequelize');

const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');

module.exports = (sequelize, DataTypes) => {
  class Feedback extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Feedback.belongsTo(models[DATABASE_MODELS.USER_ACCOUNT], {
        foreignKey: 'feedbackAbleId',
        as: 'user'
      });
    }
  }
  Feedback.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    feedbackAbleId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_TABLES.USER_ACCOUNT, 
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    feedbackAbleType: {
      type: DataTypes.ENUM('PSP', 'PetOwner'),
      allowNull: false
    },
    feedbackType: {
      type: DataTypes.ENUM(
        'Suggestion',
        'Complaint',
        'Bug Report',
        'Service Issue',
        'Account Issue',
        'Other'
      ),
      allowNull: false
    },
    title: {
      type: DataTypes.STRING,
      allowNull: true
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true
    },
    createdDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    // sequelize,
    // modelName: 'Feedback',
    tableName: DATABASE_TABLES.FEEDBACK,
    sequelize,
    modelName: DATABASE_MODELS.FEEDBACK,
  });
  return Feedback;
};