module.exports = {
    config: {
        name: "uid",
        aliases: ["id", "user-id"],
        version: "1.0.0",
        author: "IRFAN",
        countDown: 5,
        role: 0,
        description: "Get the user ID of yourself or mentioned user.",
        category: "utility",
        guide: "{pn} [mention/reply]"
    },
    onStart: async ({ api, event }) => {
        const { threadID, messageID, senderID, mentions, messageReply } = event;
        if (messageReply) return api.sendMessage(messageReply.senderID, threadID, messageID);
        if (Object.keys(mentions).length > 0) {
            let msg = "";
            for (const id in mentions) {
                msg += `${mentions[id].replace("@", "")}: ${id}\n`;
            }
            return api.sendMessage(msg.trim(), threadID, messageID);
        }
        api.sendMessage(senderID, threadID, messageID);
    }
};
