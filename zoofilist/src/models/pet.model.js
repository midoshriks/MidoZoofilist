'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class Pet extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // pet belong to an owner
      Pet.belongsTo(models.PetOwnerAccount, {
        foreignKey: 'userId',
        as: 'owner',
        onDelete: 'CASCADE'
      });

      // pet belong to a pet type
      Pet.belongsTo(models[DATABASE_MODELS.PET_TYPE], {
        foreignKey: 'petTypeId',
        as: 'petType',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });

      // weight range relationships
      Pet.belongsTo(models.WeightRange, {
        foreignKey: 'weightRangeId',
        as: 'weightRange',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });

      // breed relationships
      // A pet has many breeds
      Pet.belongsToMany(models.Breed, {
        through: models.PetBreed,
        foreignKey: 'petId',
        otherKey: 'breedId',
        as: 'breeds'
      });


      Pet.hasMany(models.PetBreed, {
        foreignKey: 'petId',
        as: 'breedRecords'
      });

      // vaccine relationships      
      // Relationships with Vaccine system
      Pet.belongsToMany(models.Vaccine, {
        through: models[DATABASE_MODELS.PET_VACCINE],
        foreignKey: 'petId',
        otherKey: 'vaccineId',
        as: 'vaccinations'
      });

      Pet.hasMany(models.PetVaccine, {
        foreignKey: 'petId',
        as: 'vaccineRecords'
      });

      // Relationships with additional information section
      // Pet.belongsToMany(models[DATABASE_MODELS.PET_INFORMATION_SECTION], {
      //   through: models[DATABASE_MODELS.PET_ADDITIONAL_INFORMATION_SELECTION],
      //   foreignKey: 'petId',
      //   otherKey: 'sectionId',
      //   as: 'sections'
      // });

      // A pet has many additional information selections
      Pet.hasMany(models.PetAdditionalInformationSelection, {
        foreignKey: 'petId',
        as: 'selections',
        onDelete: 'CASCADE' // Cascade delete selections when pet is deleted
      });


      // A pet has many images
      Pet.hasMany(models.PetGallery, {
        foreignKey: 'petId',
        as: 'gallery'
      });

      Pet.hasOne(models.PetGallery, {
        foreignKey: 'petId',
        as: 'mainImage',
        scope: {
          position: 0
        },
        constraints: false // disables foreign key constraints for scoped association
      });


      // Relationships with additional information section
      Pet.belongsToMany(models[DATABASE_MODELS.PET_INFORMATION_SECTION], {
        through: models[DATABASE_MODELS.PET_SECTION],
        foreignKey: 'petId',
        otherKey: 'sectionId',
        as: 'sections'
      });


      Pet.hasMany(models[DATABASE_MODELS.PET_SECTION], {
        foreignKey: 'petId',
        as: 'sectionStatus'
      });
    }
  }

  Pet.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: DATABASE_TABLES.USER_ACCOUNT,
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    petTypeId: DataTypes.INTEGER,
    petName: DataTypes.STRING,
    weightRangeId: DataTypes.INTEGER,
    gender: {
      type: DataTypes.ENUM('male', 'female'),
      allowNull: false,
      validate: {
        isIn: {
          args: [['male', 'female']],
          msg: "gender.invalid_value"
        }
      }
    },
    birthDate: DataTypes.DATE,
    aboutPet: DataTypes.TEXT,
    profileStatus: {
      type: DataTypes.ENUM('complete', 'incomplete', 'missingOptionalData'),
      defaultValue: "incomplete"
    },
    numberOfViews: DataTypes.INTEGER,
    adoptionDate: DataTypes.DATE
  }, {
    tableName: 'pets',
    sequelize,
    modelName: 'Pet',
    paranoid: true,       // <-- this enables soft delete
    deletedAt: 'deletedAt' // <-- this automatically manages deletedAt
  });
  return Pet;
};