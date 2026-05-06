var express = require('express');
var router = express.Router();
const serviceAdminController = require('../../controllers/admin/service.admin.controller');
const preferenceServiceController = require('../../controllers/admin/services/preference.admin.controller');
const upload = require('../../utils/multer');




router.get('/', serviceAdminController.index); 

router.get('/create', serviceAdminController.create); 
router.get('/:serviceId', serviceAdminController.show);
router.post('/', upload.single('file'), serviceAdminController.store); 
router.get('/:serviceId/edit', serviceAdminController.edit); 
router.put('/:serviceId', upload.single('file'), serviceAdminController.update);
router.delete('/:serviceId', serviceAdminController.destroy);


// Criteria
var criteriaRouter = express.Router({ mergeParams: true });
criteriaRouter.get('/create', serviceAdminController.createCriterion);
criteriaRouter.post('/', serviceAdminController.storeCriterion);
criteriaRouter.get('/:criterionId/edit', serviceAdminController.editCriterion);
criteriaRouter.put('/:criterionId', serviceAdminController.updateCriterion);
criteriaRouter.delete('/:criterionId', serviceAdminController.deleteCriterion);
router.use('/:serviceId/criteria', criteriaRouter);




// Slots
var slotRoutes = express.Router({ mergeParams: true });
slotRoutes.get('/', serviceAdminController.showSlots);
slotRoutes.get('/create', serviceAdminController.createSlot);
slotRoutes.post('/', serviceAdminController.storeSlot);
slotRoutes.get('/:slotId/edit', serviceAdminController.editSlot);
slotRoutes.put('/:slotId', serviceAdminController.updateSlot);
slotRoutes.delete('/:slotId', serviceAdminController.deleteSlot);
router.use('/:serviceId/slots', slotRoutes);

// // Sections
var sectionRouter = express.Router({ mergeParams: true });
sectionRouter.get('/',  preferenceServiceController.createSection);
sectionRouter.post('/', upload.single('file'), preferenceServiceController.storeSection);
sectionRouter.get('/:sectionId/edit', preferenceServiceController.editSection);
sectionRouter.put('/:sectionId', upload.single('file'), preferenceServiceController.updateSection);
sectionRouter.delete('/:sectionId', preferenceServiceController.destroySection);
router.use('/:serviceId/sections', sectionRouter);

// /admin/services/1/sections/10/preferences/11/edit
// Preferences
var preferenceRouter = express.Router({ mergeParams: true });
preferenceRouter.get('/', preferenceServiceController.createPreference);
preferenceRouter.post('/', upload.single('file'), preferenceServiceController.storePreference);
preferenceRouter.get('/:preferenceId/edit', preferenceServiceController.editPreference);
preferenceRouter.put('/:preferenceId', upload.single('file'), preferenceServiceController.updatePreference);
preferenceRouter.delete('/:preferenceId', preferenceServiceController.destroyPreference);
router.use('/:serviceId/sections/:sectionId/preferences', preferenceRouter);

// Options
var optionRouter = express.Router({ mergeParams: true });
optionRouter.get('/', preferenceServiceController.createOption);
optionRouter.post('/', preferenceServiceController.storeOption);
optionRouter.get('/:optionId/edit', preferenceServiceController.editOption);
optionRouter.put('/:optionId', preferenceServiceController.updateOption);
optionRouter.delete('/:optionId', preferenceServiceController.destroyOption);
router.use('/:serviceId/sections/:sectionId/preferences/:preferenceId/options', optionRouter);


// Additional Rates
var additionalRatesRoutes = express.Router({ mergeParams: true });
additionalRatesRoutes.get('/', serviceAdminController.showAdditionalRates);
additionalRatesRoutes.get('/create', serviceAdminController.createAdditionalRate);
additionalRatesRoutes.post('/', serviceAdminController.storeAdditionalRate);
additionalRatesRoutes.get('/:additionalRateId/edit', serviceAdminController.editAdditionalRate);
additionalRatesRoutes.put('/:additionalRateId', serviceAdminController.updateAdditionalRate);
additionalRatesRoutes.delete('/:additionalRateId', serviceAdminController.deleteAdditionalRate);
router.use('/:serviceId/additional/rates', additionalRatesRoutes);

module.exports = router;