const route = require("../helpers/route");
const { logger } = require("./winston");

module.exports = {
  adminHandle: (req, error, plt, backUrl, routeUrl, json) => {   
    error.plt = plt || "Error";
    error.backUrl = routeUrl ?? (backUrl ? route(backUrl) : (req.originalUrl || '/admin'));
    error.details = error.details || { message: error.message }
    error.json = json || false;
    console.log(json);
    
    return error;
  },
  finalHandle: (error, req, res, next) => {
    error.status = error.status || 500;
    error.message = error.message || "Invalid server error"
    console.log('Handling error:', { message: error.message, status: error.status, details: error.details });
    logger.error(error);
    req.flash('error', error.details);
    if (error.json) {
      return res.status(error.status).json({
        plt: error.plt,
        message: error.message,
        details: error.details,
        backUrl: error.backUrl
      });
    }
    return res.redirect(error.backUrl);
  }
}