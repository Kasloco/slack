require('dotenv').config();

const config = {
  slack: {
    botToken: process.env.SLACK_BOT_TOKEN,
    channelId: process.env.SLACK_CHANNEL_ID,
    webhookUrl: process.env.SLACK_WEBHOOK_URL,
    defaultUsername: process.env.DEFAULT_USERNAME || 'Cursor',
    defaultIconUrl: process.env.DEFAULT_ICON_URL || null,
    defaultIconEmoji: process.env.DEFAULT_ICON_EMOJI || ':robot_face:',
  },
};

function validateConfig() {
  const errors = [];

  if (!config.slack.botToken && !config.slack.webhookUrl) {
    errors.push('Either SLACK_BOT_TOKEN or SLACK_WEBHOOK_URL must be set in .env file');
  }

  if (config.slack.botToken && !config.slack.channelId) {
    errors.push('SLACK_CHANNEL_ID must be set when using SLACK_BOT_TOKEN');
  }

  if (errors.length > 0) {
    throw new Error(`Configuration errors:\n${errors.join('\n')}`);
  }

  return true;
}

module.exports = {
  config,
  validateConfig,
};
