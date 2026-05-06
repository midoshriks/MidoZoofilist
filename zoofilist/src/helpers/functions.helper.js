const db = require('../models');

module.exports = {
    hasRequiredParams: (body, params = []) => {
        return params.every(key => body[key] !== undefined && body[key] !== null && body[key].length !== 0);
    },
    requiredFields: (body, params = []) => {
        const missing = params.filter(field => !(field in body) || body[field] === undefined || body[field] === null);

        // Optional: for array fields, check if empty
        const emptyArrays = params
            .filter(field => Array.isArray(body[field]) && body[field].length === 0);

        return [...missing, ...emptyArrays];
    },
    getParamsForDeepLink: (app, screenKey) => {
        const { PET_OWNER_DEEP_LINKS, PSP_DEEP_LINKS } = require('../constants/deep-links.constant');
        const deepLinks = app === 'psp' ? PSP_DEEP_LINKS : PET_OWNER_DEEP_LINKS;
        const entry = deepLinks[screenKey];
        if (!entry) return null;
        return entry.params;
    },
    normalizeVersion: (version) => {
        if (!version) return null;
        const parts = version.split('.');
        while (parts.length < 3) parts.push('0'); // ensure x.y.z format
        return parts.map(p => p.padStart(3, '0')).join('.');
    },
    validateFilesInRequest: async (file, extensions, max_size) => {
        const { fileTypeFromBuffer } = await import('file-type'); // dynamic import
        // Case 1: file is an object with { buffer: "..." }
        let base64String = typeof file === "object" && file.buffer ? file.buffer : file;
        // Case 2: file is a base64 string
        if (typeof base64String !== "string") {
            throw createError(GENERAL_ERROR.NOT_ALLOW.code, "psp.gallery.invalid_format");
        }

        // Remove prefix if present
        base64String = base64String.replace(/^data:image\/\w+;base64,/, "");
        const buffer = Buffer.from(base64String, "base64");
        if (buffer.length > max_size) {
            return { valid: false, error: 'file.size_exceeded' };
        }

        const type = await fileTypeFromBuffer(buffer);
        const { ext, mime } = type;
        const mimetype = mime.split('/').pop();
        if (
            !extensions.includes(mimetype) ||
            !extensions.includes(ext.toLowerCase())
        ) {
            return { valid: false, error: 'file.type_invalid' };
        }
        return { valid: true };
    }
}