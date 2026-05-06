'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class ServiceCertificate extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models[DATABASE_MODELS.SERVICE], {
        foreignKey: 'serviceId',
        as: 'service'
      });

      this.belongsTo(models[DATABASE_MODELS.CERTIFICATE], {
        foreignKey: 'certId',
        as: 'certificate'
      });
    }
  }
  ServiceCertificate.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    serviceId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_TABLES.SERVICE,
        key: 'id'
      }
    },
    certId: {
      type: DataTypes.INTEGER,
      references: {
        model: DATABASE_TABLES.CERTIFICATE,
        key: 'id'
      }
    }
  }, {
    tableName: DATABASE_TABLES.SERVICE_CERTIFICATE,
    sequelize,
    modelName: DATABASE_MODELS.SERVICE_CERTIFICATE,
  });
  return ServiceCertificate;
};