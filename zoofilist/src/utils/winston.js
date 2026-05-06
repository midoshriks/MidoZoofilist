const winston = require('winston');
const {combine, timestamp, printf, json, prettyPrint, errors} = winston.format;
const winstonRotate = require('winston-daily-rotate-file');


module.exports = {
    consoleLogger: winston.createLogger({
        level: 'info',
        format: winston.format.cli(),
        transports: [
            new winston.transports.Console(),
        ]
    }),

    logger:  winston.createLogger({       
        level: 'info', 
        format: combine(
            errors({stack:true}),
            timestamp(),
            json(),
            prettyPrint()
            // printf((info)=> `${info.timestamp} ${info.level}: ${info.message}` )
        ),
        transports: [
            new winston.transports.DailyRotateFile({
                filename: "logger-%DATE%.log",
                frequency: "1d",
                datePattern: "YYYY-MM-DD",
                maxFiles: 1,
                dirname : "loggers"
            }),
        ]
    })
}
