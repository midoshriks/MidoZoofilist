const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../../models/constants/model-names.constant');
const serviceAdminService = require('../../services/admin/service.admin.service');
    
module.exports = {
  // Get all preferences
  async getAllPreferences(req, res, next) {
    try {

      const preferences = await PspPreference.findAll({
        include: [
          {
            association: 'sections',
            through: { attributes: [] } // Exclude junction table attributes
          },
          {
            association: 'options'
          },
          {
            association: 'selections'
          }
        ]
      });

      res.json(preferences);
    } catch (error) {
      next(error);
    }
  }
};