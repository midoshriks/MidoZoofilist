const createError = require('http-errors')
const { adminHandle } = require('../../../utils/ErrorHandler');
const { logger } = require('../../../utils/winston');
const route = require('../../../helpers/route');
const { sequelize } = require('../../../models');
const { adminResponse, contentResponse } = require('../../../utils/response');
const { STORAGE_FOLDERS } = require('../../../constants/storage-folders.constant');
const storageHandler = require('../../../lib/storage/index.storage');
const { GENERAL_ERROR } = require('../../../constants/errors.constant');
const CategoriesBlogsService = require('../../../services/blogs/categories.service');




const MODEL_NAME = 'admin/blogs/categories';
const TITLE = 'Categories Blogs'

module.exports = {
    async index(req, res, next) {
        try {
            const categoriesblogs = await CategoriesBlogsService.findAllCategoriesBlogs();
            // return res.json(categoriesblogs);
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`, {
                title: TITLE,
                subtitle: 'categories blogs',
                plural: 'categoriesblogs',
                singular: 'category blog',
                categoriesblogs,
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
                subtitle: 'categories blogs',
                plural: 'categoriesblogs',
                singular: 'category blog',
            });
        }
        catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.blogs.categories.index'));
        }
    },
    async store(req, res, next) {
        try {
            // return res.json(req.body);      

            const categoriesblogsData = {
                ...req.body,
            };
            const categoriesblogs = await CategoriesBlogsService.store(categoriesblogsData);

            req.flash('success', req.t("categoriesblogs.created"))
            return res.redirect(route('admin.blogs.categories.index'))

        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },
    async edit(req, res, next) {
        try {
            const categoriesblog = await CategoriesBlogsService.findByPk(req.params.categotyId);
            if (!categoriesblog) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'categories blog not found');
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
                title: TITLE,
                subtitle: 'categories blogs',
                plural: 'categoriesblogs',
                singular: 'category blog',
                categoriesblog
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.blogs.categories.index'));
        }
    },
    async update(req, res, next) {
        try {
            const categoriesblogs = await CategoriesBlogsService.findByPk(req.params.categotyId);
            if (!categoriesblogs) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'categories blogs not found');

            await categoriesblogs.update(req.body);

            req.flash('success', req.t("categoriesblogs.updated"));
            return res.redirect(route('admin.blogs.categories.index'));

        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.blogs.categories.index'));
        }
    },

    async destroy(req, res, next) {
        try {
            const categoriesblog = await CategoriesBlogsService.findByPk(req.params.categotyId);
            if (!categoriesblog) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'categories blogs not found');
            await categoriesblog.destroy();

            // return res.json(categoriesblog);
            req.flash('success', req.t('categoriesblog.deleted'));

            return res.redirect(route('admin.blogs.categories.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.blogs.categories.index'));
        }
    }
}