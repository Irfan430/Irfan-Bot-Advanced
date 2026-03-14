module.exports = {
    config: {
        name: "leave",
        version: "1.0.0",
        author: "IRFAN",
        description: "Notify when a member leaves the group."
    },
    onEvent: async ({ api, event, config }) => {
        const { threadID, logMessageType, logMessageData } = event;
        if (logMessageType === "log:unsubscribe") {
            const { leftParticipantFbId } = logMessageData;
            if (leftParticipantFbId !== api.getCurrentUserID()) {
                api.getUserInfo(leftParticipantFbId, (err, userInfo) => {
                    if (err) return;
                    const { name } = userInfo[leftParticipantFbId];
                    api.sendMessage(`${name} has left the group.`, threadID);
                });
            }
        }
    }
};
