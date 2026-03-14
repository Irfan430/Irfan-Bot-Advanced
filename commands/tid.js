module.exports = {
    config: {
        name: "tid",
        aliases: ["thread-id", "group-id"],
        version: "1.0.0",
        author: "IRFAN",
        countDown: 5,
        role: 0,
        description: "Get the thread ID of the current group.",
        category: "utility",
        guide: "{pn}"
    },
    onStart: async ({ api, event }) => {
        const { threadID, messageID } = event;
        api.sendMessage(threadID, threadID, messageID);
    }
};
