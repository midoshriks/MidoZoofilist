'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PetBreed extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PetBreed.belongsTo(models.Breed, {
        foreignKey: 'breedId',
        as: 'Breed'
      });
      PetBreed.belongsTo(models.Pet, {
        foreignKey: 'petId',
        as: 'pet'
      });

    }
  }
  PetBreed.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    petId: DataTypes.INTEGER,
    breedId: DataTypes.INTEGER,
    otherBreed: DataTypes.STRING
  }, {
    tableName: "pet_breeds",
    sequelize,
    modelName: 'PetBreed',
    indexes: [
      {
        unique: true,
        fields: ['petId', 'breedId']
      }
    ]
  });
  return PetBreed;
};