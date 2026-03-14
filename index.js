const fs = require('fs-extra');
const path = require('path');
const login = require('fca-ultimate-edition');
const log = require('./utils/logger');
const handler = require('./core/handler');
const config = require('./config.json');

const appStatePath = path.join(__dirname, 'appstate.json');

if (!fs.existsSync(appStatePath)) {
    log.error('appstate.json not found. Please provide a valid appstate.');
    process.exit(1);
}

const appState = JSON.parse(fs.readFileSync(appStatePath, 'utf8'));

login({ appState }, (err, api) => {
    if (err) {
        log.error(`Login failed: ${err.message}`);
        return;
    }

    log.success('Logged in successfully!');
    api.setOptions(config.FCA_OPTIONS);

    const { handleMessage, handleEvent } = handler(api, config);

    api.listenMqtt((err, event) => {
        if (err) {
            log.error(`Listen error: ${err.message}`);
            return;
        }

        if (event.type === 'message' || event.type === 'message_reply') {
            handleMessage(event);
        } else {
            handleEvent(event);
        }
    });
});
