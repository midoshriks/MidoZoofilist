const helmet = require("helmet");
const isDev = process.env.NODE_ENV !== "production";

module.exports = {
    helmetMiddleware: helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],

                scriptSrc: [
                    "'self'",
                    "'unsafe-inline'",
                    "'unsafe-eval'",

                    // App / UI
                    "https://adminlte.io",
                    "https://cdnjs.cloudflare.com",
                    "https://cdn.jsdelivr.net",

                    // Google
                    "https://www.googletagmanager.com",
                    "https://www.google-analytics.com",
                    "https://googleads.g.doubleclick.net",

                    // Facebook
                    "https://connect.facebook.net"
                ],

                connectSrc: [
                    "'self'",
                    // Google Analytics / Ads
                    "https://www.google-analytics.com",
                    "https://stats.g.doubleclick.net",
                    "https://www.google.com",
                    "https://googleads.g.doubleclick.net",
                    "https://www.googleadservices.com",
                    "https://www.googletagmanager.com",
                    // Assets
                    "https://cdn.jsdelivr.net",
                    "https://ik.imagekit.io",
                    "https://assets9.lottiefiles.com",

                    // Facebook
                    "https://connect.facebook.net",
                ],

                imgSrc: [
                    "'self'",
                    "data:",
                    "blob:",
                    // Google
                    "https://www.google.com",
                    "https://www.google.com.eg",
                    "https://www.googletagmanager.com",
                    "https://googleads.g.doubleclick.net",
                    // Facebook
                    "https://connect.facebook.net",
                    "https://www.facebook.com",
                    "https://ik.imagekit.io",
                    "https://assets9.lottiefiles.com"
                ],

                frameSrc: [
                    "'self'",
                    "https://www.googletagmanager.com"
                ],

                styleSrc: [
                    "'self'",
                    "'unsafe-inline'",
                    "https://fonts.googleapis.com",
                    "https://cdnjs.cloudflare.com",
                    "https://cdn.jsdelivr.net"
                ],

                fontSrc: [
                    "'self'",
                    "data:",
                    "https://fonts.gstatic.com"
                ],

                objectSrc: ["'none'"],

                frameAncestors: ["'self'"],

                ...(isDev ? {} : { upgradeInsecureRequests: [] })
            }
        }
    })
};
