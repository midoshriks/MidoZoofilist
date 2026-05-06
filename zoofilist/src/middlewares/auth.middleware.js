const createError = require('http-errors')
const { reIssueAccessToken } = require("../services/jwt.service");
const { verifyJwt } = require("../utils/jwt.utils");
const { logger } = require("../utils/winston");

module.exports = {
    isAuthorize: async (req, res, next) => {
        try {
            if (!req.headers.authorization && !req.body.accessToken) return next(createError.Unauthorized())
            let secret = 'ACCESS_TOKEN_SECRET'
            if (req.body.accessToken) {
                req.headers.authorization = `Bearer ${req.body.accessToken}`;
                secret = 'ADMIN_TOKEN_SECRET'
            }
            const accessToken = req.headers.authorization.replace(
                /^Bearer\s/,
                ""
            );


            const { decodedToken, expired } = verifyJwt(accessToken, secret);

            if (decodedToken) {
                req.body.payload = decodedToken
                return next();
            }

            const refreshToken = req.headers['x-refresh']
            if (expired === true && refreshToken) {
                const newAccessToken = await reIssueAccessToken(refreshToken);

                if (newAccessToken) {
                    res.setHeader("x-access-token", newAccessToken);
                }
                const { decodedToken } = verifyJwt(newAccessToken, "ACCESS_TOKEN_SECRET");
                req.body.payload = decodedToken
            } else {
                return next(createError(401, (expired) ? req.t('jwt_expired') : req.t('jwt_unauthorized')))
            }
            next()
        } catch (error) {
            logger.error(error)
            next(error)
        }
    }
}