var express = require('express');
var router = express.Router();
const notificationTemplateController = require('../../controllers/admin/notification_template.admin.controller');
const permission = require('../../middlewares/admin.middleware').permission;

// Template CRUD
router.get('/', notificationTemplateController.index); // GET || List all templates
router.get('/create', notificationTemplateController.create); // GET || Show create form
router.post('/', notificationTemplateController.store); // POST || Store template
router.get('/:templateId/edit', notificationTemplateController.edit); // GET || Show edit form
router.put('/:templateId', notificationTemplateController.update); // PUT || Update template
router.delete('/:templateId', notificationTemplateController.destroy); // DELETE || Delete template

// Test Send - لازم يكون قبل Create Version!
// router.post('/versions/:versionId/test', notificationTemplateController.sendTest);
// Version management - لازم /versions/:versionId routes تكون قبل /:templateId/versions
router.post('/versions/:versionId/test', notificationTemplateController.sendTest); // POST || Send test notification

// Version management
router.post('/:templateId/versions', notificationTemplateController.createVersion); // POST || Create new version
router.post('/versions/:versionId/approve', notificationTemplateController.approveVersion); // POST || Approve version
router.post('/versions/:versionId/reject', notificationTemplateController.rejectVersion); // POST || Reject version


module.exports = router;
