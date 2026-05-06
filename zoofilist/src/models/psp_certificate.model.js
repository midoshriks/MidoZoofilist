'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class Certificate extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models[DATABASE_MODELS.PSP_ACCOUNT], {
        foreignKey: 'pspId',
        as: 'psp'
      });

      this.hasMany(models[DATABASE_MODELS.SERVICE_CERTIFICATE], {
        foreignKey: 'certId',
        as: 'serviceCertificates'
      });

      this.belongsToMany(models[DATABASE_MODELS.SERVICE], {
        through: models[DATABASE_MODELS.SERVICE_CERTIFICATE],
        foreignKey: 'certId',
        otherKey: 'serviceId',
        as: 'services'
      });
    }
  }
  Certificate.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    pspId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_MODELS.PSP,
        key: 'id'
      }
    },
    type: DataTypes.STRING,
    title: { type: DataTypes.STRING, allowNull: false },
    subtitle: DataTypes.STRING,
    source: DataTypes.STRING,
    certificateUrl: { type: DataTypes.STRING, allowNull: false },
    isVerified: { type: DataTypes.BOOLEAN, defaultValue: false }
  }, {
    tableName: DATABASE_TABLES.CERTIFICATE,
    sequelize,
    modelName: DATABASE_MODELS.CERTIFICATE,
  });
  return Certificate;
};