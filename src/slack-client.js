const { WebClient } = require('@slack/web-api');
const axios = require('axios');
const { config } = require('./config');

let slackClient = null;

function getSlackClient() {
  if (!slackClient && config.slack.botToken) {
    slackClient = new WebClient(config.slack.botToken);
  }
  return slackClient;
}

function buildIconOptions(options) {
  const iconUrl = options.iconUrl || config.slack.defaultIconUrl;
  if (iconUrl) {
    return { icon_url: iconUrl };
  }
  const iconEmoji = options.iconEmoji || config.slack.defaultIconEmoji;
  if (iconEmoji) {
    return { icon_emoji: iconEmoji };
  }
  // No override — Slack will use the app's configured icon from api.slack.com/apps
  return {};
}

async function sendSlackMessage(message, options = {}) {
  const channelId = options.channelId || config.slack.channelId;

  if (config.slack.webhookUrl) {
    return sendWebhookMessage(message, options);
  }

  const client = getSlackClient();

  if (!client) {
    throw new Error('Slack client not configured. Please set SLACK_BOT_TOKEN or SLACK_WEBHOOK_URL in .env');
  }

  try {
    let messagePayload;

    if (typeof message === 'string') {
      messagePayload = {
        channel: channelId,
        text: message,
        username: options.username || config.slack.defaultUsername,
        ...buildIconOptions(options),
      };
    } else {
      messagePayload = {
        channel: channelId,
        ...message,
      };
    }

    const result = await client.chat.postMessage(messagePayload);

    console.log('✅ Message sent successfully to Slack!');
    console.log(`   Channel: ${channelId}`);
    console.log(`   Timestamp: ${result.ts}`);

    return result;
  } catch (error) {
    console.error('❌ Error sending message to Slack:', error.message);

    if (error.data) {
      console.error('   Error details:', error.data);
    }

    throw error;
  }
}

async function sendWebhookMessage(message, options = {}) {
  if (!config.slack.webhookUrl) {
    throw new Error('SLACK_WEBHOOK_URL not configured in .env');
  }

  try {
    let payload;

    if (typeof message === 'string') {
      payload = {
        text: message,
        username: options.username || config.slack.defaultUsername,
        ...buildIconOptions(options),
      };
    } else {
      payload = message;
    }

    const response = await axios.post(config.slack.webhookUrl, payload);

    if (response.status === 200 && response.data === 'ok') {
      console.log('✅ Message sent successfully via webhook!');
      return { ok: true };
    } else {
      throw new Error(`Unexpected response: ${response.data}`);
    }
  } catch (error) {
    console.error('❌ Error sending webhook message:', error.message);
    throw error;
  }
}

async function sendCodeSnippet(options = {}) {
  const {
    code,
    language = 'javascript',
    title = 'Code Snippet',
    channelId = config.slack.channelId,
  } = options;

  const message = {
    channel: channelId,
    text: title,
    blocks: [
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*${title}*`,
        },
      },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `\`\`\`${language}\n${code}\n\`\`\``,
        },
      },
    ],
  };

  return sendSlackMessage(message);
}

async function sendRichMessage(options = {}) {
  const {
    title,
    message,
    color = '#36a64f',
    fields = [],
    channelId = config.slack.channelId,
  } = options;

  const blocks = [];

  if (title) {
    blocks.push({
      type: 'header',
      text: {
        type: 'plain_text',
        text: title,
      },
    });
  }

  if (message) {
    blocks.push({
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: message,
      },
    });
  }

  if (fields.length > 0) {
    const fieldBlocks = fields.map(field => ({
      type: 'mrkdwn',
      text: `*${field.title}*\n${field.value}`,
    }));

    blocks.push({
      type: 'section',
      fields: fieldBlocks,
    });
  }

  const payload = {
    channel: channelId,
    text: title || message,
    blocks,
  };

  return sendSlackMessage(payload);
}

async function testConnection() {
  try {
    console.log('🔍 Testing Slack connection...\n');

    const testMessage = '🎉 Connection successful! Cursor and Slack are now connected.';
    await sendSlackMessage(testMessage);

    console.log('\n✅ Test completed successfully!');
    return true;
  } catch (error) {
    console.error('\n❌ Connection test failed:', error.message);
    return false;
  }
}

module.exports = {
  sendSlackMessage,
  sendWebhookMessage,
  sendCodeSnippet,
  sendRichMessage,
  testConnection,
};
