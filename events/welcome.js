module.exports = {
    config: {
        name: "welcome",
        version: "1.0.0",
        author: "IRFAN",
        description: "Welcome new members to the group."
    },
    onEvent: async ({ api, event, config }) => {
        const { threadID, logMessageType, logMessageData } = event;
        if (logMessageType === "log:subscribe") {
            const { addedParticipants } = logMessageData;
            for (const participant of addedParticipants) {
                const { userFbId, fullName } = participant;
                if (userFbId === api.getCurrentUserID()) {
                    api.sendMessage(`[ ${config.BOT_NAME} ]\n\nConnected successfully! My prefix is: ${config.PREFIX}\nUse ${config.PREFIX}help to see all commands.`, threadID);
                } else {
                    api.sendMessage(`Welcome ${fullName} to the group!`, threadID);
                }
            }
        }
    }
};
