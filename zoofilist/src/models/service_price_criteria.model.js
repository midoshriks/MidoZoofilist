'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class ServicePriceCriteria extends Model {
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


      // Criteria has many price points from different PSPs      
      this.hasMany(models[DATABASE_MODELS.SERVICE_PRICE], {
        foreignKey: 'criteriaId',
        as: 'prices',
        onDelete: 'CASCADE'
      });

       this.hasOne(models[DATABASE_MODELS.SERVICE_PRICE], {
        foreignKey: 'criteriaId',
        as: 'price',
        onDelete: 'CASCADE'
      });

      // Criteria belongs to a pet type
      this.belongsTo(models[DATABASE_MODELS.PET_TYPE], {
        foreignKey: 'petTypeId',
        as: 'petType',
        onDelete: 'CASCADE'
      });



    }
  }
  ServicePriceCriteria.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    serviceId: DataTypes.INTEGER,
    petTypeId: DataTypes.INTEGER,
    title: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    noOfHours: DataTypes.FLOAT,
    icon: DataTypes.STRING
  }, {
    tableName: "service_price_criteria",
    sequelize,
    modelName: 'ServicePriceCriteria',
  });
  return ServicePriceCriteria;
};