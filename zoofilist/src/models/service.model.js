'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class Service extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.hasMany(models[DATABASE_MODELS.SERVICE], {
        as: 'subServices',
        foreignKey: 'parentId',
        onDelete: 'CASCADE'
      });

      this.belongsTo(models[DATABASE_MODELS.SERVICE], {
        as: 'parent',
        foreignKey: 'parentId'
      });

      this.hasMany(models[DATABASE_MODELS.SERVICE_PRICE_CRITERIA], {
        foreignKey: 'serviceId',
        as: 'criteria',
        onDelete: 'CASCADE'
      });
      // A Service can have many prices through ServicePrice
      this.hasMany(models[DATABASE_MODELS.SERVICE_PRICE], {
        foreignKey: 'serviceId',
        as: 'prices',
        onDelete: 'CASCADE'
      });


      this.hasMany(models[DATABASE_MODELS.PSP_PREFERENCE_SELECTION], {
        foreignKey: 'serviceId',
        as: 'selections',
        onDelete: 'CASCADE'
      });


      this.belongsToMany(models[DATABASE_MODELS.PSP_ACCOUNT], {
        through: models[DATABASE_MODELS.PSP_SERVICE],
        foreignKey: 'serviceId',
        otherKey: 'pspId', // This connects through ServicePriceCriteria
        as: 'psp',
      });

      this.hasOne(models[DATABASE_MODELS.PSP_SERVICE], {
        foreignKey: 'serviceId',
        as: 'pspService',
        onDelete: 'CASCADE'
      });


      //  Associations with AdditionalRate through AdditionalRateService
      this.hasMany(models[DATABASE_MODELS.ADDITIONAL_RATE_SERVICE], {
        foreignKey: 'serviceId',
        as: 'additionalRateServices',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });

      this.belongsToMany(models[DATABASE_MODELS.ADDITIONAL_RATE], {
        through: models[DATABASE_MODELS.ADDITIONAL_RATE_SERVICE],
        foreignKey: 'serviceId',
        otherKey: 'additionalRateId',
        as: 'additionalRates'
      });

      this.hasMany(models[DATABASE_MODELS.SERVICE_CERTIFICATE], {
        foreignKey: 'serviceId',
        as: 'serviceCertificates',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });

      this.belongsToMany(models[DATABASE_MODELS.CERTIFICATE], {
        through: models[DATABASE_MODELS.SERVICE_CERTIFICATE],
        foreignKey: 'serviceId',
        otherKey: 'certId',
        as: 'certificates'
      });


      this.hasMany(models[DATABASE_MODELS.PSP_PREFERENCE_SECTION], {
        foreignKey: 'serviceId',
        as: 'sections',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });

      this.hasMany(models[DATABASE_MODELS.SERVICES_TIME_SLOT], {
        foreignKey: 'serviceId',
        as: 'slots',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });
    }
  }
  Service.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    icon: DataTypes.STRING,
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    parentId: DataTypes.INTEGER,
    servicePath: DataTypes.STRING,
    status: DataTypes.ENUM('inactive', 'active'),
    isLastLevel: DataTypes.BOOLEAN,
    isAddOn: DataTypes.BOOLEAN,
    hasAdditionalRate: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: 0
    },
    position: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 100
    },
    infoTitle: DataTypes.STRING,
    infoDescription: DataTypes.TEXT,
  }, {
    tableName: DATABASE_TABLES.SERVICE,
    sequelize,
    modelName: DATABASE_MODELS.SERVICE,
  });
  return Service;
};