const express = require('express');
const router = express.Router();
const upload = require('../../../utils/multer');

const profilePSPController = require('../../../controllers/admin/psp/profile.admin.controller');
const pspPreferenceSchema = require('../../../schema/admin/preference.admin.schema');
// const permission = require('../../middlewares/admin.middleware').permission;

// ─────────────────────────────
// PSP Profile Routes
// ─────────────────────────────

// GET all PSP profiles
router.get('/', profilePSPController.index);

// ─────────────────────────────
// PSP Sections Routes
// ─────────────────────────────
const sectionRouter = express.Router({ mergeParams: true });

// Create section
sectionRouter.get('/create', profilePSPController.section_create);
sectionRouter.post('/', upload.single('file'), pspPreferenceSchema.storeSection, profilePSPController.section_store);

// Edit, Update, Delete section
sectionRouter.get('/:id/edit', profilePSPController.section_edit);
sectionRouter.put('/:id', upload.single('file'), pspPreferenceSchema.storeSection, profilePSPController.section_update);
sectionRouter.delete('/:id', profilePSPController.section_destroy);

// Mount sections under /psp/sections
router.use('/sections', sectionRouter);

// ─────────────────────────────
// PSP Questions Routes (Nested under Section)
// ─────────────────────────────
const questionRouter = express.Router({ mergeParams: true });

questionRouter.get('/create', profilePSPController.preference_create);
questionRouter.post('/', upload.single('file'), pspPreferenceSchema.storePreference, profilePSPController.preference_store);

questionRouter.get('/:preferenceId/edit', profilePSPController.preference_edit);
questionRouter.put('/:preferenceId', upload.single('file'), pspPreferenceSchema.storePreference, profilePSPController.preference_update);
questionRouter.delete('/:preferenceId', profilePSPController.preference_destroy);

// Mount questions under /psp/sections/:sectionId/questions
sectionRouter.use('/:sectionId/preferences', questionRouter);

// ─────────────────────────────
// PSP Options Routes (Nested under Question)
// ─────────────────────────────
const optionRouter = express.Router({ mergeParams: true });

optionRouter.get('/create', profilePSPController.option_create);
optionRouter.post('/', pspPreferenceSchema.storeOption, profilePSPController.option_store);

optionRouter.get('/:optionId/edit', profilePSPController.option_edit);
optionRouter.put('/:optionId', pspPreferenceSchema.storeOption, profilePSPController.option_update);
optionRouter.delete('/:optionId', profilePSPController.option_destroy);

// Mount options under /psp/sections/:sectionId/questions/:preferenceId/options
questionRouter.use('/:preferenceId/options', optionRouter);

module.exports = router;
