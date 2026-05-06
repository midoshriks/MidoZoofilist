'use strict';
const { Model } = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');

module.exports = (sequelize, DataTypes) => {
    class Tag extends Model {
        static associate(models) {
            // define association here if needed in the future
            this.belongsToMany(models[DATABASE_MODELS.FRONT.BLOG], {
                through: models[DATABASE_MODELS.FRONT.BLOG_TAG],
                foreignKey: 'tagId',
                otherKey: 'blogId',
                as: 'blogs'
            });
        }
    }

    Tag.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            title: {
                type: DataTypes.STRING,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: DATABASE_MODELS.FRONT.TAG,
            tableName: DATABASE_TABLES.FRONT.TAG,
            timestamps: true,
        }
    );

    return Tag;
}