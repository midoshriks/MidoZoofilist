'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ServicePrice extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      ServicePrice.belongsTo(models.Service, {
        foreignKey: 'serviceId',
        as: 'service'
      });

      ServicePrice.belongsTo(models.ServicePriceCriteria, {
        foreignKey: 'criteriaId',
        as: 'criteria'
      });

      ServicePrice.belongsTo(models.PSPAccount, {
        foreignKey: 'pspId',
        as: 'psp'
      });
    }
  }
  ServicePrice.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    pspId: DataTypes.INTEGER,
    criteriaId: DataTypes.INTEGER,
    serviceId: DataTypes.INTEGER,
    price: DataTypes.DECIMAL,
    status: DataTypes.ENUM('inactive', 'active'),
    description: DataTypes.TEXT
  }, {
    tableName: "service_prices",
    sequelize,
    modelName: 'ServicePrice',
    indexes: [
      {
        unique: true,
        fields: ['pspId', 'criteriaId', 'serviceId']
      }
    ]
  });
  return ServicePrice;
};