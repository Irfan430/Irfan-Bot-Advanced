const axios = require('axios');

module.exports = {
    config: {
        name: "gpt",
        aliases: ["ai", "chatgpt"],
        version: "1.0.0",
        author: "IRFAN",
        countDown: 5,
        role: 0,
        description: "Ask GPT anything.",
        category: "ai",
        guide: "{pn} [question]"
    },
    onStart: async ({ api, event, args }) => {
        const { threadID, messageID } = event;
        const query = args.join(" ");
        if (!query) return api.sendMessage("Please provide a question.", threadID, messageID);

        api.sendMessage("Searching for answer...", threadID, async (err, info) => {
            try {
                const res = await axios.get(`https://api.kenliejugar.net/gptgo/?text=${encodeURIComponent(query)}`);
                const answer = res.data.response;
                api.editMessage(answer, info.messageID);
            } catch (error) {
                api.editMessage("Failed to get answer from GPT.", info.messageID);
            }
        }, messageID);
    }
};
