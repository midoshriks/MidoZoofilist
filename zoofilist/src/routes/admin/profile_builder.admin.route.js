const express = require('express');
const router = express.Router();

const profileBuilderPSPController = require('../../controllers/admin/profile_builder_psp.admin.controller');
const profileBuilderPSPSchema = require('../../schema/admin/profile_builder_psp.admin.schema');
// const permission = require('../../middlewares/admin.middleware').permission;

// ─────────────────────────────
// PSP Profile Routes
// ─────────────────────────────

// GET all PSP profiles
router.get('/psp', profileBuilderPSPController.psp_index);

// ─────────────────────────────
// PSP Sections Routes
// ─────────────────────────────
const sectionRouter = express.Router({ mergeParams: true });

// Create section
sectionRouter.get('/create', profileBuilderPSPController.psp_section_create);
sectionRouter.post('/', profileBuilderPSPSchema.storeSection, profileBuilderPSPController.psp_section_store);

// Edit, Update, Delete section
sectionRouter.get('/:id/edit', profileBuilderPSPController.psp_section_edit);
sectionRouter.put('/:id', profileBuilderPSPSchema.storeSection, profileBuilderPSPController.psp_section_update);
sectionRouter.delete('/:id', profileBuilderPSPController.psp_section_destroy);

// Mount sections under /psp/sections
router.use('/psp/sections', sectionRouter);

// ─────────────────────────────
// PSP Questions Routes (Nested under Section)
// ─────────────────────────────
const questionRouter = express.Router({ mergeParams: true });

questionRouter.get('/create', profileBuilderPSPController.psp_question_create);
questionRouter.post('/', profileBuilderPSPSchema.storeQuestion, profileBuilderPSPController.psp_question_store);

questionRouter.get('/:questionId/edit', profileBuilderPSPController.psp_question_edit);
questionRouter.put('/:questionId', profileBuilderPSPSchema.storeQuestion, profileBuilderPSPController.psp_question_update);
questionRouter.delete('/:questionId', profileBuilderPSPController.psp_question_destroy);

// Mount questions under /psp/sections/:sectionId/questions
sectionRouter.use('/:sectionId/questions', questionRouter);

// ─────────────────────────────
// PSP Options Routes (Nested under Question)
// ─────────────────────────────
const optionRouter = express.Router({ mergeParams: true });

optionRouter.get('/create', profileBuilderPSPController.psp_option_create);
optionRouter.post('/', profileBuilderPSPSchema.storeOption, profileBuilderPSPController.psp_option_store);

optionRouter.get('/:optionId/edit', profileBuilderPSPController.psp_option_edit);
optionRouter.put('/:optionId', profileBuilderPSPSchema.storeOption, profileBuilderPSPController.psp_option_update);
optionRouter.delete('/:optionId', profileBuilderPSPController.psp_option_destroy);

// Mount options under /psp/sections/:sectionId/questions/:questionId/options
questionRouter.use('/:questionId/options', optionRouter);

module.exports = router;
