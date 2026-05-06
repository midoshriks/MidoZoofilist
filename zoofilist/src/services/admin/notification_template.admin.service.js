const createError = require('http-errors')
const db = require('../../models');
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const NotificationTemplate = require('../crud.service')(DATABASE_MODELS.NOTIFICATION_TEMPLATE);
const NotificationTemplateVersion = require('../crud.service')(DATABASE_MODELS.NOTIFICATION_TEMPLATE_VERSION);

module.exports = {
    /**
     * Find all notification templates
     */
    async findAll() {
        console.log('🔹 Service.findAll() called');
        return await NotificationTemplate.findAll([
            {
                model: DATABASE_MODELS.NOTIFICATION_TEMPLATE_VERSION,
                as: 'currentVersion',
            },
            {
                model: DATABASE_MODELS.NOTIFICATION_TEMPLATE_VERSION,
                as: 'versions',
            }
        ], [['createdAt', 'DESC']]);
    },

    /**
     * Find template by primary key
     */
    async findByPk(id) {
        console.log('🔹 Service.findByPk() called with id:', id);
        return await NotificationTemplate.findByPk(id, [
            {
                model: DATABASE_MODELS.NOTIFICATION_TEMPLATE_VERSION,
                as: 'currentVersion',
            },
            {
                model: DATABASE_MODELS.NOTIFICATION_TEMPLATE_VERSION,
                as: 'versions',
            }
        ]);
    },

    /**
     * Find template by event key, channel, and language
     */
    async findByEventKey(eventKey, channel, languageCode) {
        return await NotificationTemplate.findOne(
            { eventKey, channel, languageCode },
            [
                {
                    model: DATABASE_MODELS.NOTIFICATION_TEMPLATE_VERSION,
                    as: 'currentVersion',
                }
            ]
        );
    },

    /**
     * Create new template
     */
    async create(data) {
        console.log('🔹 Service.create() called with:', data);
        const result = await NotificationTemplate.create(data);
        console.log('🔹 Service.create() result:', result);
        return result;
    },

    /**
     * Find one template with conditions
     */
    findOne: async (options) => {
        console.log('🔹 Service.findOne() called with:', options);
        const NotificationTemplate = db[DATABASE_MODELS.NOTIFICATION_TEMPLATE];
        return await NotificationTemplate.findOne(options);
    },

    /**
     * Update template
     */
    async update(id, data) {
        const template = await NotificationTemplate.findByPk(id);
        if (!template) {
            throw new Error('Template not found');
        }
        return await NotificationTemplate.update(data, [{ id }]);
    },

    /**
     * Delete template
     */
    async destroy(id) {
        return await NotificationTemplate.destroy({ id });
    },

    /**
     * Get all versions for a template
     */
    async getVersions(templateId) {
        return await NotificationTemplateVersion.findAll(
            null,
            [['versionNumber', 'DESC']],
            null,
            { templateId }
        );
    },

    /**
     * Create new version
     */
    async createVersion(data) {
        console.log('🔹 Service.createVersion() called with:', data);
        const result = await NotificationTemplateVersion.create(data);
        console.log('🔹 Service.createVersion() result:', result);
        return result;
    },

    /**
     * Find version by primary key
     */
    async findVersionByPk(id) {
        return await NotificationTemplateVersion.findByPk(id);
    },

    /**
     * Update current version of template
     */
    async updateCurrentVersion(templateId, versionId) {
        return await NotificationTemplate.update(
            { currentVersionId: versionId },
            [{ id: templateId }]
        );
    },

    /**
     * Archive current live version
     */
    async archiveCurrentVersion(templateId) {
        return await NotificationTemplateVersion.update(
            { status: 'archived' },
            [{ templateId, status: 'live' }]
        );
    },

    /**
     * Get live version for a template
     */
    async getLiveVersion(templateId) {
        return await NotificationTemplateVersion.findOne({
            templateId,
            status: 'live'
        });
    },

    /**
     * Find latest PSP with user data for test send
     */
    async findLatestPspWithUser() {
        const PspModel = require('../../../src/services/crud.service')(DATABASE_MODELS.PSP_ACCOUNT);
        const results = await PspModel.findAll(
            [{ model: DATABASE_MODELS.USER_ACCOUNT, as: 'user' }],
            [['id', 'DESC']],
            1,
            null
        );
        return results[0] || null;
    },

    /**
     * Find latest PetOwner with user data for test send
     */
    async findLatestPetOwnerWithUser() {
        const PetOwnerModel = require('../../../src/services/crud.service')(DATABASE_MODELS.PET_OWNER_ACCOUNTS);
        const results = await PetOwnerModel.findAll(
            [{ model: DATABASE_MODELS.USER_ACCOUNT, as: 'user' }],
            [['id', 'DESC']],
            1,
            null
        );
        return results[0] || null;
    },


    /**
     * Get template with live version by event key
     */
    async getActiveTemplate(eventKey, channel, languageCode) {
        const template = await this.findByEventKey(eventKey, channel, languageCode);
        if (!template) {
            return null;
        }

        const liveVersion = await this.getLiveVersion(template.id);
        if (!liveVersion) {
            return null;
        }

        return {
            template,
            version: liveVersion
        };
    },

    /**
 * Find version by primary key
 */
    findVersionByPk: async (versionId) => {
        console.log('🔹 Service.findVersionByPk() called with id:', versionId);
        const NotificationTemplateVersion = db[DATABASE_MODELS.NOTIFICATION_TEMPLATE_VERSION];
        return await NotificationTemplateVersion.findByPk(versionId);
    },
};