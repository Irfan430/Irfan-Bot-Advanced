module.exports = {
    config: {
        name: "unsend",
        aliases: ["u", "delete"],
        version: "1.0.0",
        author: "IRFAN",
        countDown: 5,
        role: 0,
        description: "Unsend the bot's message.",
        category: "utility",
        guide: "{pn} (reply to the bot's message)"
    },
    onStart: async ({ api, event }) => {
        const { threadID, messageID, messageReply, senderID } = event;
        if (!messageReply) return api.sendMessage("Please reply to the bot's message to unsend it.", threadID, messageID);
        if (messageReply.senderID !== api.getCurrentUserID()) return api.sendMessage("I can only unsend my own messages.", threadID, messageID);

        api.unsendMessage(messageReply.messageID, (err) => {
            if (err) return api.sendMessage("Failed to unsend the message.", threadID, messageID);
        });
    }
};
