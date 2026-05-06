'use strict';
const { Model } = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');


module.exports = (sequelize, DataTypes) => {
    class Blog extends Model {
        static associate(models) {
            // define association here if needed in the future
            this.belongsToMany(models[DATABASE_MODELS.FRONT.CATEGORY], {
                through: models[DATABASE_MODELS.FRONT.BLOG_CATEGORY],
                foreignKey: 'blogId',
                otherKey: 'categoryId',
                as: 'categories'
            });

            this.belongsToMany(models[DATABASE_MODELS.FRONT.TAG], {
                through: models[DATABASE_MODELS.FRONT.BLOG_TAG],
                foreignKey: 'blogId',
                otherKey: 'tagId',
                as: 'tags'
            });
        }
    }

    Blog.init({
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        attachment: {
            type: DataTypes.STRING,
            allowNull: true
        },
        isPublished: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },
        publishedAt: {
            type: DataTypes.DATE,
            allowNull: true
        },
        views: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        }

    }, {
        sequelize,
        modelName: DATABASE_MODELS.FRONT.BLOG,
        tableName: DATABASE_TABLES.FRONT.BLOG,
        timestamps: true
    });

    return Blog;
};
