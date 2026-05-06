const createError = require('http-errors')
const { adminHandle } = require('../../../utils/ErrorHandler');
const { logger } = require('../../../utils/winston');
const route = require('../../../helpers/route');
const { sequelize } = require('../../../models');
const { adminResponse, contentResponse } = require('../../../utils/response');
const { STORAGE_FOLDERS } = require('../../../constants/storage-folders.constant');
const storageHandler = require('../../../lib/storage/index.storage');
const { GENERAL_ERROR } = require('../../../constants/errors.constant');
const TagsBlogsService = require('../../../services/blogs/tags.service');




const MODEL_NAME = 'admin/blogs/tags';
const TITLE = 'Tags Blogs'

module.exports = {
    async index(req, res, next) {
        try {
            const tagsblogs = await TagsBlogsService.findAllTagsBlogs();
            // return res.json(tagsblogs);
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`, {
                title: TITLE,
                subtitle: 'tags blogs',
                plural: 'tagsblogs',
                singular: 'tag blog',
                tagsblogs,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },
    async create(req, res, next) {
        try {
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/create.ejs`, {
                title: TITLE,
                subtitle: 'tags blogs',
                plural: 'tagsblogs',
                singular: 'tag blog',
            });
        }
        catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.blogs.tags.index'));
        }
    },
    async store(req, res, next) {
        try {
            // return res.json(req.body);      

            const tagsblogsData = {
                ...req.body,
            };
            const tagsblogs = await TagsBlogsService.store(tagsblogsData);

            req.flash('success', req.t("tagsblogs.created"))
            return res.redirect(route('admin.blogs.tags.index'))

        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },
    async edit(req, res, next) {
        try {
            const tagsblog = await TagsBlogsService.findByPk(req.params.tagId);
            if (!tagsblog) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'tags blog not found');
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
                title: TITLE,
                subtitle: 'tags blogs',
                plural: 'tagsblogs',
                singular: 'tag blog',
                tagsblog
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.blogs.tags.index'));
        }
    },
    async update(req, res, next) {
        try {
            const tagsblogs = await TagsBlogsService.findByPk(req.params.tagId);
            if (!tagsblogs) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'tags blogs not found');

            await tagsblogs.update(req.body);

            req.flash('success', req.t("tags blogs.updated"));
            return res.redirect(route('admin.blogs.tags.index'));

        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.blogs.tags.index'));
        }
    },

    async destroy(req, res, next) {
        try {
            const tagsblog = await TagsBlogsService.findByPk(req.params.tagId);
            if (!tagsblog) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'tags blogs not found');
            await tagsblog.destroy();

            // return res.json(tagsblog);
            req.flash('success', req.t('tagsblog.deleted'));

            return res.redirect(route('admin.blogs.tags.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.blogs.tags.index'));
        }
    }
}