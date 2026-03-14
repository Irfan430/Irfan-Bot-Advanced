const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');
const log = require('../utils/logger');

module.exports = (api, config) => {
    const commands = new Map();
    const events = new Map();

    // Load Commands
    const commandFiles = fs.readdirSync(path.join(__dirname, '../commands')).filter(file => file.endsWith('.js'));
    for (const file of commandFiles) {
        try {
            const command = require(`../commands/${file}`);
            if (command.config && command.onStart) {
                commands.set(command.config.name, command);
                if (command.config.aliases) {
                    command.config.aliases.forEach(alias => commands.set(alias, command));
                }
            }
        } catch (error) {
            log.error(`Failed to load command ${file}: ${error.message}`);
        }
    }
    log.info(`Loaded ${commands.size} commands.`);

    // Load Events
    const eventFiles = fs.readdirSync(path.join(__dirname, '../events')).filter(file => file.endsWith('.js'));
    for (const file of eventFiles) {
        try {
            const event = require(`../events/${file}`);
            if (event.config && event.onEvent) {
                events.set(event.config.name, event);
            }
        } catch (error) {
            log.error(`Failed to load event ${file}: ${error.message}`);
        }
    }
    log.info(`Loaded ${events.size} events.`);

    return {
        handleMessage: async (event) => {
            const { body, threadID, messageID, senderID } = event;
            if (!body || !body.startsWith(config.PREFIX)) return;

            const args = body.slice(config.PREFIX.length).trim().split(/ +/);
            const commandName = args.shift().toLowerCase();

            const command = commands.get(commandName);
            if (!command) return;

            try {
                await command.onStart({ api, event, args, config, commands });
            } catch (error) {
                log.error(`Error executing command ${commandName}: ${error.message}`);
                api.sendMessage(`[ ERROR ] An error occurred while executing the command: ${error.message}`, threadID, messageID);
            }
        },
        handleEvent: async (event) => {
            for (const [name, eventModule] of events) {
                try {
                    await eventModule.onEvent({ api, event, config });
                } catch (error) {
                    log.error(`Error in event ${name}: ${error.message}`);
                }
            }
        }
    };
};
