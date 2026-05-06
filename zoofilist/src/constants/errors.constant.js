module.exports = {
  GENERAL_ERROR: {
    SOMETHING_WENT_WRONG: 'Something went wrong',
    BAD_REQUEST: { message: 'Bad request', code: 400 }, // createError.BadRequest
    UNAUTHORIZED: { message: 'Unauthorized', code: 401 }, // createError.Unauthorized
    FORBIDDEN: { message: 'Operation Forbidden', code: 403 }, // createError.Forbidden
    NOT_FOUND: { message: 'Not found', code: 404 }, // createError.NotFound
    NOT_ALLOW: { message: 'Not allow', code: 405 }, // createError.MethodNotAllowed
    UNPROCESSABLE_ENTITY: { message: 'Unprocessable entity', code: 422 }, // createError.UnprocessableEntity
    LOCKED: { message: 'locked', code: 423 }, // createError.locked
    TOO_MANY_REQUESTS: { message: 'Too many requests', code: 429, }, // createError.TooManyRequests
    SOMETHING_WENT_WRONG_CODE: { message: 'Internal server error', code: 500 }, // createError.InternalServerError
    EXPIRED: { message: 'expired', code:  601},
    NOT_ENOUGH_COINS: 'Not enough coins',
  },
  ASSET_ERRORS: {
    TOO_BIG: 'Asset size is too big.',
    TOO_MANY: 'Too many assets uploaded',
    ASSET_TYPE_NOT_SUPPORTED: 'Asset type not supported',
  }
}
