module.exports = {
    config: {
        name: "restart",
        aliases: ["r", "reboot"],
        version: "1.0.0",
        author: "IRFAN",
        countDown: 5,
        role: 2,
        description: "Restart the bot.",
        category: "admin",
        guide: "{pn}"
    },
    onStart: async ({ api, event, config }) => {
        const { threadID, messageID, senderID } = event;
        if (!config.ADMINS.includes(senderID)) return api.sendMessage("You don't have permission to use this command.", threadID, messageID);

        api.sendMessage("Restarting the bot...", threadID, () => {
            process.exit(1);
        });
    }
};
