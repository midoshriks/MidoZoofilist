'use strict';
const { Model } = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');

module.exports = (sequelize, DataTypes) => {
  class BlogTag extends Model {
    static associate(models) {
      // define association here if needed in the future
    }
  }

  BlogTag.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      blogId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: DATABASE_TABLES.FRONT.BLOG,
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      tagId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: DATABASE_TABLES.FRONT.TAG,
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      }
    },
    {
      sequelize,
      modelName: DATABASE_MODELS.FRONT.BLOG_TAG,
      tableName: DATABASE_TABLES.FRONT.BLOG_TAG,
      timestamps: true
    }
  );

  return BlogTag;
};