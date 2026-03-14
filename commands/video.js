const axios = require('axios');
const fs = require('fs-extra');
const path = require('path');

module.exports = {
    config: {
        name: "video",
        aliases: ["v", "ytvideo"],
        version: "1.0.0",
        author: "IRFAN",
        countDown: 15,
        role: 0,
        description: "Download and play video from YouTube.",
        category: "media",
        guide: "{pn} [video name]"
    },
    onStart: async ({ api, event, args }) => {
        const { threadID, messageID } = event;
        const query = args.join(" ");
        if (!query) return api.sendMessage("Please provide a video name.", threadID, messageID);

        api.sendMessage(`Searching for "${query}"...`, threadID, async (err, info) => {
            try {
                const searchRes = await axios.get(`https://api.kenliejugar.net/yts/?search=${encodeURIComponent(query)}`);
                const video = searchRes.data.results[0];
                if (!video) return api.editMessage("No results found.", info.messageID);

                const downloadRes = await axios.get(`https://api.kenliejugar.net/ytdl/?url=${encodeURIComponent(video.url)}`);
                const videoUrl = downloadRes.data.video;
                const filePath = path.join(__dirname, `../assets/${Date.now()}.mp4`);

                const writer = fs.createWriteStream(filePath);
                const response = await axios({
                    url: videoUrl,
                    method: 'GET',
                    responseType: 'stream'
                });

                response.data.pipe(writer);

                writer.on('finish', () => {
                    api.sendMessage({
                        body: `🎥 Title: ${video.title}\n⏱ Duration: ${video.duration}`,
                        attachment: fs.createReadStream(filePath)
                    }, threadID, () => {
                        fs.unlinkSync(filePath);
                    }, messageID);
                    api.unsendMessage(info.messageID);
                });

                writer.on('error', () => {
                    api.editMessage("Failed to download video.", info.messageID);
                });

            } catch (error) {
                api.editMessage("An error occurred while processing your request.", info.messageID);
            }
        }, messageID);
    }
};
