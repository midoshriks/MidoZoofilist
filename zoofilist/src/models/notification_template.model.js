'use strict';
const { Model } = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');

module.exports = (sequelize, DataTypes) => {
  class NotificationTemplate extends Model {
    static associate(models) {
      // Association with NotificationTemplateVersion
      NotificationTemplate.hasMany(models[DATABASE_MODELS.NOTIFICATION_TEMPLATE_VERSION], {
        foreignKey: 'templateId',
        as: 'versions',
        onDelete: 'CASCADE',
        hooks: true
      });

      // Association with current version
      NotificationTemplate.belongsTo(models[DATABASE_MODELS.NOTIFICATION_TEMPLATE_VERSION], {
        foreignKey: 'currentVersionId',
        as: 'currentVersion',
        constraints: false
      });
    }
  }

  NotificationTemplate.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    eventKey: {
      type: DataTypes.STRING,
      allowNull: false,
      comment: 'Unique identifier for the event type (e.g., user_signup, booking_confirmed)'
    },
    channel: {
      type: DataTypes.ENUM('email', 'sms', 'push', 'in_app'),
      allowNull: false,
      comment: 'Communication channel for the notification'
    },
    languageCode: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'en',
      comment: 'Language code (e.g., en, ar)'
    },
    name: {
      type: DataTypes.STRING,
      allowNull: true,
      comment: 'Name of the notification template'
    },
    currentVersionId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Reference to the active version of this template'
    },
    isPublic: DataTypes.BOOLEAN,
    notificationAbleType: DataTypes.STRING,
    notificationAbleId: DataTypes.INTEGER,
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: DATABASE_TABLES.NOTIFICATION_TEMPLATE,
    sequelize,
    modelName: DATABASE_MODELS.NOTIFICATION_TEMPLATE,
    indexes: [
      {
        unique: true,
        fields: ['eventKey', 'channel', 'languageCode'],
        name: 'unique_template_key'
      }
    ]
  });

  return NotificationTemplate;
};
