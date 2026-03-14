module.exports = {
    config: {
        name: "help",
        aliases: ["h", "menu"],
        version: "1.0.0",
        author: "IRFAN",
        countDown: 5,
        role: 0,
        description: "Show all available commands.",
        category: "info",
        guide: "{pn} [command name]"
    },
    onStart: async ({ api, event, args, config, commands }) => {
        const { threadID, messageID } = event;
        if (!args[0]) {
            let msg = `[ ${config.BOT_NAME} ]\n\n`;
            const categories = {};
            for (const [name, command] of commands) {
                const category = command.config.category || "General";
                if (!categories[category]) categories[category] = [];
                if (!categories[category].includes(name)) categories[category].push(name);
            }

            for (const category in categories) {
                msg += `📌 ${category.toUpperCase()}:\n${categories[category].join(", ")}\n\n`;
            }
            msg += `Total Commands: ${commands.size}\nUse ${config.PREFIX}help [command] for details.`;
            return api.sendMessage(msg, threadID, messageID);
        }

        const commandName = args[0].toLowerCase();
        const command = commands.get(commandName);
        if (!command) return api.sendMessage(`Command "${commandName}" not found.`, threadID, messageID);

        const { name, version, author, description, category, guide } = command.config;
        let msg = `[ COMMAND INFO ]\n\n`;
        msg += `Name: ${name}\n`;
        msg += `Version: ${version}\n`;
        msg += `Author: ${author}\n`;
        msg += `Category: ${category}\n`;
        msg += `Description: ${description}\n`;
        msg += `Guide: ${guide.replace(/{pn}/g, config.PREFIX + name)}`;
        api.sendMessage(msg, threadID, messageID);
    }
};
