const JWT = require('jsonwebtoken'); // generate token
const createError = require('http-errors');
const { logger } = require('./winston');

module.exports = {
    signJwt: (userId, model, secretKey) => {
        return new Promise((resolve, reject) => {
            const payload = {}
            const secret = process.env[secretKey]
            const options = {
                expiresIn: (secretKey == 'ACCESS_TOKEN_SECRET') ? "1h" : "1y",
                issuer: model,
                audience: `${userId}`
            }
            JWT.sign(payload, secret, options, (error, token) => {
                if (error) {
                    logger.error(error);
                    reject(createError.InternalServerError())
                }
                resolve(token)
            })
        })
    },
    verifyJwt: (token, secretKey) => {
        try {
            const decodedToken = JWT.verify(token, process.env[secretKey])
            return {
                valid: true,
                expired: false,
                decodedToken,
            }
        } catch (error) {
            const message = error.name == "JsonWebTokenError" ? 'Unauthorized' : error.message
            
            
            return {
                valid: false,
                expired: message == "jwt expired" ? true : message,
                decoded: null,
            };
        }
    }
}