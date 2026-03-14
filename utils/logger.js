const chalk = require('chalk');
const moment = require('moment-timezone');

const getTime = () => moment().tz('Asia/Dhaka').format('HH:mm:ss DD/MM/YYYY');

module.exports = {
    info: (msg) => console.log(chalk.blue(`[ INFO ] [ ${getTime()} ] ${msg}`)),
    warn: (msg) => console.log(chalk.yellow(`[ WARN ] [ ${getTime()} ] ${msg}`)),
    error: (msg) => console.log(chalk.red(`[ ERROR ] [ ${getTime()} ] ${msg}`)),
    success: (msg) => console.log(chalk.green(`[ SUCCESS ] [ ${getTime()} ] ${msg}`)),
    custom: (msg, color) => console.log(chalk[color](`[ CUSTOM ] [ ${getTime()} ] ${msg}`))
};
