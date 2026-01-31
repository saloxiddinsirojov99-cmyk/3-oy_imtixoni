import winston from "winston";

export default winston.createLogger({
  transports: [
    new winston.transports.File({ filename: "src/logs/app.log" })
  ]
});