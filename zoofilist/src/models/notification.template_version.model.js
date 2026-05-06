'use strict';
const { Model } = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');

module.exports = (sequelize, DataTypes) => {
  class NotificationTemplateVersion extends Model {
    static associate(models) {
      // Association with NotificationTemplate
      NotificationTemplateVersion.belongsTo(models[DATABASE_MODELS.NOTIFICATION_TEMPLATE], {
        foreignKey: 'templateId',
        as: 'template',
        onDelete: 'CASCADE'
      });
    }
  }

  NotificationTemplateVersion.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    templateId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      comment: 'Reference to the parent template'
    },
    versionNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      comment: 'Sequential version number'
    },
    subject: {
      type: DataTypes.STRING,
      allowNull: true,
      comment: 'Subject of the notification template version (e.g., "Welcome Email")'
    },
    body: {
      type: DataTypes.TEXT,
      allowNull: false,
      comment: 'The actual content/body of the notification'
    },
    variables: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'JSON object containing dynamic variables (e.g., {userName, bookingId})'
    },
    status: {
      type: DataTypes.ENUM('pending', 'live', 'rejected', 'archived'),
      allowNull: false,
      defaultValue: 'pending',
      comment: 'Current status of this version'
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Internal notes or comments about this version'
    },
    approvedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Timestamp when this version was approved'
    },
    rejectedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Timestamp when this version was rejected'
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: DATABASE_TABLES.NOTIFICATION_TEMPLATE_VERSION,
    sequelize,
    modelName: DATABASE_MODELS.NOTIFICATION_TEMPLATE_VERSION,
    indexes: [
      {
        fields: ['templateId', 'status'],
        name: 'idx_template_status'
      },
      {
        fields: ['status'],
        name: 'idx_status'
      }
    ]
  });

  return NotificationTemplateVersion;
};
