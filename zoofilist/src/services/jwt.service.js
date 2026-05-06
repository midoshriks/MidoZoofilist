const { verifyJwt, signJwt } = require("../utils/jwt.utils");
const { logger } = require("../utils/winston");
const db = require('../models');

module.exports = {
    reIssueAccessToken: async (refreshToken, model) => {
        try {
            const { decodedToken, valid } = verifyJwt(refreshToken, "REFRESH_TOKEN_SECRET");           
            if (!valid) return false;
            const useModel = require('./crud.service')(decodedToken.iss);
            const result = await useModel.findByPk(decodedToken.aud);
            if (!result) return false;
            const accessToken = await signJwt(decodedToken.aud, 'PSPAccountModel', 'ACCESS_TOKEN_SECRET')
            return accessToken
        } catch (error) {
            logger.error(error)
        }
    }
}