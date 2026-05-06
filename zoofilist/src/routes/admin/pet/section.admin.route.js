const express = require('express');
const router = express.Router();

const upload = require('../../../utils/multer');
const petProfileSectionAdminController = require('../../../controllers/admin/pet/section.admin.controller');

// ─────────────────────────────
// MAIN ROUTES (Sections)
// /admin/pet/profile-sections
// ─────────────────────────────

// GET all pet profile sections
router.get('/', petProfileSectionAdminController.index);

// CREATE new section
router.get('/create', petProfileSectionAdminController.create);
router.post('/', upload.single('file'), petProfileSectionAdminController.store);

// ─────────────────────────────
// SECTION ROUTER
// /admin/pet/profile-sections/:sectionId
// ─────────────────────────────
const sectionRouter = express.Router({ mergeParams: true });

sectionRouter.get('/', petProfileSectionAdminController.show);
sectionRouter.get('/edit', petProfileSectionAdminController.edit);
sectionRouter.put('/', upload.single('file'), petProfileSectionAdminController.update);
sectionRouter.delete('/', petProfileSectionAdminController.destroy);

// ─────────────────────────────
// INFORMATION ROUTER
// /admin/pet/profile-sections/:sectionId/information
// ─────────────────────────────
const infoRouter = express.Router({ mergeParams: true });

// Info create/store
infoRouter.get('/create', petProfileSectionAdminController.createInfo);
infoRouter.post('/', upload.single('file'), petProfileSectionAdminController.storeInfo);

// ─────────────────────────────
// INFORMATION DETAIL ROUTER
// /admin/pet/profile-sections/:sectionId/information/:infoId
// ─────────────────────────────
const infoDetailRouter = express.Router({ mergeParams: true });

infoDetailRouter.get('/edit', petProfileSectionAdminController.editInfo);
infoDetailRouter.put('/', upload.single('file'), petProfileSectionAdminController.updateInfo);
infoDetailRouter.delete('/', petProfileSectionAdminController.destroyInfo);

// ─────────────────────────────
// OPTION ROUTER
// /admin/pet/profile-sections/:sectionId/information/:infoId/options
// ─────────────────────────────
const optionRouter = express.Router({ mergeParams: true });

// Option create/store
optionRouter.get('/create', petProfileSectionAdminController.createOption);
optionRouter.post('/', upload.single('file'), petProfileSectionAdminController.storeOption);

// ─────────────────────────────
// OPTION DETAIL ROUTER
// /admin/pet/profile-sections/:sectionId/information/:infoId/options/:optId
// ─────────────────────────────
const optionDetailRouter = express.Router({ mergeParams: true });

optionDetailRouter.get('/edit', petProfileSectionAdminController.editOption);
optionDetailRouter.put('/', upload.single('file'), petProfileSectionAdminController.updateOption);
optionDetailRouter.delete('/', petProfileSectionAdminController.destroyOption);

// Mount nested routers
optionRouter.use('/:optId', optionDetailRouter);
infoDetailRouter.use('/options', optionRouter);
infoRouter.use('/:infoId', infoDetailRouter);
sectionRouter.use('/information', infoRouter);
router.use('/:sectionId', sectionRouter);

module.exports = router;
