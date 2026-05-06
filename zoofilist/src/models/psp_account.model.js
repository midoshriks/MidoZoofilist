'use strict';
const {
  Model
} = require('sequelize');
const { DATABASE_TABLES, DATABASE_MODELS } = require('../constants/model-names.constant');
module.exports = (sequelize, DataTypes) => {
  class PSPAccount extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models[DATABASE_MODELS.USER_ACCOUNT], {
        foreignKey: 'userId',
        as: 'user'
      })

      this.hasMany(models.Insurance, {
        foreignKey: 'pspId',
        as: 'insurances',
      })

      // PSP (M:M) SERVICE
      this.belongsToMany(models[DATABASE_MODELS.SERVICE], {
        through: models[DATABASE_MODELS.PSP_SERVICE],
        foreignKey: 'pspId',
        otherKey: 'serviceId', // This connects through ServicePriceCriteria
        as: 'services',
      });

      // PSP (1:M) SERVICE RECORD
      this.hasMany(models[DATABASE_MODELS.PSP_SERVICE], {
        foreignKey: 'pspId',
        as: 'serviceRecords',
      });

      // A PSP can provide many services criteria through pricing
      this.belongsToMany(models.ServicePriceCriteria, {
        through: models.ServicePrice,
        foreignKey: 'pspId',
        otherKey: 'criteriaId', // This connects through ServicePriceCriteria
        as: 'criteria',
      });

      // A PSP has many service prices
      this.hasMany(models.ServicePrice, {
        foreignKey: 'pspId',
        as: 'pricing'
      });

      // notification
      this.hasMany(models[DATABASE_MODELS.APP_NOTIFICATION], {
        foreignKey: 'notificationAbleId',        // Uses userId in notifications table
        constraints: false,          // Disables foreign key constraints
        scope: {
          notificationAbleType: 'PSP'                // Adds automatic scope for PSP notifications
        },
        as: 'notifications'         // Alias for the association
      });


      // addresses
      this.hasMany(models[DATABASE_MODELS.ADDRESS_BOOK], {
        foreignKey: 'addressAbleId',
        constraints: false,
        scope: {
          addressAbleType: 'PSP'
        },
        as: 'addresses'
      });

      // A psp has many images
      this.hasMany(models[DATABASE_MODELS.PSP_GALLERY], {
        foreignKey: 'pspId',
        as: 'gallery'
      });

      this.hasOne(models[DATABASE_MODELS.PSP_GALLERY], {
        foreignKey: 'pspId',
        as: 'mainImage',
        scope: {
          position: 0
        },
        constraints: false // disables foreign key constraints for scoped association
      });


      // A psp has a checker
      this.hasMany(models[DATABASE_MODELS.PSP_CHECKER], {
        foreignKey: 'pspId',
        as: 'checker'
      });


      // PSP ↔ PSP_PREFERENCE_SECTION (M:N) for preferences of a service
      this.belongsToMany(models[DATABASE_MODELS.PSP_PREFERENCE_SECTION], {
        through: models[DATABASE_MODELS.PREFERENCE_SECTION], // join table
        foreignKey: 'pspId',
        otherKey: 'sectionId',
        as: 'pspServiceSections'
      });

      // PSP ↔ PSP_PREFERENCE_SECTION (M:N) for preferences of the profile
      this.belongsToMany(models[DATABASE_MODELS.PSP_PREFERENCE_SECTION], {
        through: models[DATABASE_MODELS.PREFERENCE_SECTION], // join table
        scope: {
          serviceId: null // only include entries where serviceId is null
        },
        foreignKey: 'pspId',
        otherKey: 'sectionId',
        as: 'preferences',
      });


      // PSP ↔ Preference Section (1:N)
      this.hasMany(models[DATABASE_MODELS.PREFERENCE_SECTION], {
        foreignKey: 'pspId',
        as: 'sectionStatuses'
      });


      // PSP ↔ Preference Selection (1:N)
      this.hasMany(models[DATABASE_MODELS.PSP_PREFERENCE_SELECTION], {
        foreignKey: 'pspId',
        as: 'selections',
        onDelete: 'CASCADE' // Cascade delete selections when PSP is deleted
      });


      this.hasMany(models[DATABASE_MODELS.PET], {
        key: 'userId',
        foreignKey: 'userId',
        as: 'pets'
      });


      this.hasMany(models[DATABASE_MODELS.CERTIFICATE], {
        foreignKey: 'pspId',
        as: 'certificates'
      });

      this.hasOne(models[DATABASE_MODELS.PSP_SEARCHABLE], {
        foreignKey: 'pspId',
        as: 'searchable'
      });

    }
  }
  PSPAccount.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: DataTypes.INTEGER,
    icon: DataTypes.STRING,
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    birthDate: DataTypes.DATE,
    gender: {
      type: DataTypes.ENUM('male', 'female', 'pns'),
      defaultValue: 'pns'
    },
    status: {
      type: DataTypes.ENUM('pending', 'readyToUse', 'completed', 'active', 'inactive', 'suspended'),
      defaultValue: 'pending'
    },
    backgroundCheckStatus: {
      type: DataTypes.ENUM('pending', 'inReview', 'consider', 'clear'),
      defaultValue: null
    },
    preferencesStatus: {
      type: DataTypes.ENUM('pending', 'inProgress', 'completed'),
      defaultValue: 'pending'
    },
    setDefaultAddress: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    quizStatus: {
      type: DataTypes.ENUM('pending', 'failed', 'pass'),
      defaultValue: 'pending'
    },
    loginStatus: {
      type: DataTypes.ENUM('loggedIn', 'loggedOut', 'suspended'),
      defaultValue: 'loggedOut'
    },
    experienceStartDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    isBasicInfoComplete: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    // Rating
    overAllRating: {
      type: DataTypes.FLOAT,
      defaultValue: 0
    },
    overAllRatingCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },

    // Online
    isOnline: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    completeAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: null
    },
    accountStatus: {
      type: DataTypes.ENUM('active', 'inactive', 'suspended'),
      defaultValue: 'active'
    },
    isTest: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false
    }
  }, {
    tableName: DATABASE_TABLES.PSP_ACCOUNT,
    sequelize,
    modelName: DATABASE_MODELS.PSP_ACCOUNT,
  });
  return PSPAccount;

};