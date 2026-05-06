const express = require('express');
const { homeResponse } = require('../utils/response');
const CategoriesBlogsService = require('../services/blogs/categories.service');
const TagsBlogsService = require('../services/blogs/tags.service');
const BlogsService = require('../services/blogs/blogs.service');
const serviceAdminService = require('../services/admin/service.admin.service');
const { generateQRCodeWithLogo } = require('../views/home/qr-code/generate-qr');



const router = express.Router();

// Home Landing Page
router.get('/', async (req, res) => {
    const blogs = await BlogsService.findAllBlogs();
    const services = await serviceAdminService.findAllServices();

    return homeResponse(req, res, 200, '../views/home/index.ejs', {
        title: 'Zoofilist',
        blogs,
        services

    });
});

// Download App By Link
router.get('/download/app', async (req, res) => {
    return homeResponse(req, res, 200, '../views/home/download_app.ejs', {
        title: 'Zoofilist',
    });
});

// Our Blog Page
router.get('/blogs', async (req, res) => {
    const categoriesblogs = await CategoriesBlogsService.findAllCategoriesBlogs();
    const tagsblogs = await TagsBlogsService.findAllTagsBlogs();
    const blogs = await BlogsService.findAllBlogs();
    // return res.json(blogs);
    return homeResponse(req, res, 200, '../views/home/blogs/blog.ejs', {
        title: 'Blog',
        categoriesblogs,
        tagsblogs,
        blogs
    });
});

// blog details
router.get('/blogs/:blogId/blog-details', async (req, res) => {
    const categoriesblogs = await CategoriesBlogsService.findAllCategoriesBlogs();
    const tagsblogs = await TagsBlogsService.findAllTagsBlogs();
    const blog = await BlogsService.findByPk(req.params.blogId);
    // if (!blog) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'blog not found');
    // return res.json(blog);
    if (!blog) {
        throw createError(GENERAL_ERROR.NOT_FOUND.code, 'blog not found');
    }

    // زيادة المشاهدات
    await blog.increment('views', { by: 1 });


    return homeResponse(req, res, 200, '../views/home/blogs/blog-details.ejs', {
        title: 'blog-details',
        categoriesblogs,
        tagsblogs,
        blog
    });
});

// blog By Tags
router.get('/blogs/tag/:tagId/', async (req, res) => {
    const blogs = await BlogsService.findBlogsByTagId(req.params.tagId);
    if (!blogs) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'blog not found');
    const categoriesblogs = await CategoriesBlogsService.findAllCategoriesBlogs();
    const tagsblogs = await TagsBlogsService.findAllTagsBlogs();
    // return res.json(blogs);

    return homeResponse(req, res, 200, '../views/home/blogs/blog.ejs', {
        title: 'blogs',
        categoriesblogs,
        tagsblogs,
        blogs
    });
});

// Get WeSites PSP
router.get('/become/provider', async (req, res) => {
    return homeResponse(req, res, 200, '../views/home/website_psp.ejs', {
        title: 'Zoofilist',
    });
});

router.get('/service/dog_walking', async (req, res) => {
    return homeResponse(req, res, 200, '../views/home/wedgies/services/dog_walking.ejs', {
    });
});

router.get('/service/house_sitting', async (req, res) => {
    return homeResponse(req, res, 200, '../views/home/wedgies/services/house_sitting.ejs', {
    });
});

router.get('/service/grooming', async (req, res) => {
    return homeResponse(req, res, 200, '../views/home/wedgies/services/grooming.ejs', {
    });
});

router.get('/qr-download', async (req, res) => {
    return homeResponse(req, res, 200, '../views/home/qr-code/qr-download.ejs', {
        title: 'Download QR Code',
    });
});
router.get('/generate-qr', async (req, res) => {
    try {
        const outputPath = await generateQRCodeWithLogo();
        return res.download(outputPath, 'zoofilist-qr.png');
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Failed to generate QR',
        });
    }
});

// router.get('/generate-qr', async (req, res) => {
//     try {
//         const outputPath = await generateQRCodeWithLogo();
//         return res.download(outputPath);
//     } catch (error) {
//         console.error(error);
//         return res.status(500).send('Failed to generate QR');
//     }
// });

module.exports = router;