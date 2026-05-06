const createError = require('http-errors');
const { adminHandle } = require('../../../utils/ErrorHandler');
const { logger } = require('../../../utils/winston');
const route = require('../../../helpers/route');
const { adminResponse, contentResponse } = require('../../../utils/response');
const { STORAGE_FOLDERS } = require('../../../constants/storage-folders.constant');
const storageHandler = require('../../../lib/storage/index.storage');
const { GENERAL_ERROR } = require('../../../constants/errors.constant');
const BlogsService = require('../../../services/blogs/blogs.service');
const { DATABASE_MODELS } = require('../../../constants/model-names.constant');
const BlogTagModel = require('../../../services/crud.service')(DATABASE_MODELS.FRONT.BLOG_TAG);
const BlogCategoryModel = require('../../../services/crud.service')(DATABASE_MODELS.FRONT.BLOG_CATEGORY);


const MODEL_NAME = 'admin/blogs/blogs';
const TITLE = 'Blogs';

module.exports = {
    async index(req, res, next) {
        try {
            const blogs = await BlogsService.findAllDAshboardBlogs();
            // return res.json(blogs);
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`, {
                title: TITLE,
                subtitle: 'blogs',
                plural: 'blogs',
                singular: 'blog',
                blogs,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, 'AdminError', 'admin.dashboard.index'));
        }
    },

    async create(req, res, next) {
        try {
            const { categories, tags } = await BlogsService.getCreateData();

            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/create.ejs`, {
                title: TITLE,
                subtitle: 'blogs',
                plural: 'blogs',
                singular: 'blog',
                categories,
                tags
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, 'AdminError', 'admin.blogs.blogs.index'));
        }
    },
    async store(req, res, next) {
        try {
            // return res.json(req.body);         
            let attachment = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.BLOGS);
                attachment = uploadFile.filename;
            }

            const isPublished = req.body.isPublished ? 1 : 0;

            const blogData = {
                ...req.body,
                isPublished,
                ...(attachment ? { attachment } : {}),
                ...(isPublished ? { publishedAt: new Date() } : {}),
            };

            const blog = await BlogsService.store(blogData);

            const cleanTags = [...new Set(
                (req.body.tags || []).map(Number).filter(Boolean)
            )];

            if (cleanTags.length) {
                await BlogTagModel.bulkCreate(
                    cleanTags.map(tagId => ({
                        blogId: blog.id,
                        tagId
                    }))
                );
            }

            const categoryId = Number(req.body.categories);
            if (categoryId) {
                await BlogCategoryModel.create({
                    blogId: blog.id,
                    categoryId
                });
            }

            req.flash('success', req.t('blogs.created'));
            return res.redirect(route('admin.blogs.blogs.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, 'AdminError', 'admin.blogs.blogs.index'));
        }
    },
    async edit(req, res, next) {
        try {
            const blog = await BlogsService.findByPk(req.params.blogId);
            if (!blog) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'blog not found');

            const { categories, tags } = await BlogsService.getEditData(blog.id);

            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
                title: TITLE,
                subtitle: 'blogs',
                plural: 'blogs',
                singular: 'blog',
                blog,
                categories,
                tags
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, 'AdminError', 'admin.blogs.blogs.index'));
        }
    },

    async update(req, res, next) {
        try {
            const blog = await BlogsService.findByPk(req.params.blogId);
            if (!blog) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'blog not found');
            const isPublished = req.body.isPublished ? 1 : 0;

            let attachment = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.BLOGS);
                attachment = uploadFile.filename;
            }

            const updateData = {
                ...req.body,
                ...(attachment && { attachment }),
                isPublished,
                tags: (req.body.tags || []).map(Number).filter(Boolean),
            };

            // ✅ لو اتنشر دلوقتي لأول مرة
            if (isPublished && !blog.publishedAt) {
                updateData.publishedAt = new Date();
            }

            if (!isPublished) {
                updateData.publishedAt = null;
            }

            const cleanTags = [...new Set(
                (req.body.tags || []).map(Number).filter(Boolean)
            )];

            await BlogTagModel.destroy({
                blogId: blog.id
            });

            if (cleanTags.length) {
                await BlogTagModel.bulkCreate(
                    cleanTags.map(tagId => ({
                        blogId: blog.id,
                        tagId
                    }))
                );
            }

            const categoryId = Number(req.body.categories);
            if (categoryId) {
                // مسح الفئة القديمة
                await BlogCategoryModel.destroy({
                    blogId: blog.id
                });

                // إضافة الفئة الجديدة
                await BlogCategoryModel.create({
                    blogId: blog.id,
                    categoryId
                });
            }

            await BlogsService.updateBlog(blog.id, updateData);

            req.flash('success', req.t('blogs.updated'));
            return res.redirect(route('admin.blogs.blogs.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, 'AdminError', 'admin.blogs.blogs.index'));
        }
    },

    async destroy(req, res, next) {
        try {
            const blog = await BlogsService.findByPk(req.params.blogId);
            if (!blog) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'blog not found');

            await BlogsService.destroy(blog.id);

            req.flash('success', req.t('blogs.deleted'));
            return res.redirect(route('admin.blogs.blogs.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, 'AdminError', 'admin.blogs.blogs.index'));
        }
    },
};
