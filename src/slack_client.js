require('dotenv').config();
const { WebClient } = require('@slack/web-api');

class SlackClient {
  constructor() {
    this.client = new WebClient(process.env.SLACK_BOT_TOKEN);
  }

  async sendMessage(channel, text, blocks = null) {
    try {
      const result = await this.client.chat.postMessage({
        channel: channel,
        text: text,
        blocks: blocks
      });
      console.log('Message sent successfully:', result.ts);
      return result;
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  }

  async getChannels() {
    try {
      const result = await this.client.conversations.list();
      return result.channels;
    } catch (error) {
      console.error('Error getting channels:', error);
      throw error;
    }
  }

  async getUserInfo(userId) {
    try {
      const result = await this.client.users.info({ user: userId });
      return result.user;
    } catch (error) {
      console.error('Error getting user info:', error);
      throw error;
    }
  }

  async testConnection() {
    try {
      const result = await this.client.auth.test();
      console.log('✅ Connected to Slack!');
      console.log('Bot User ID:', result.user_id);
      console.log('Team:', result.team);
      return result;
    } catch (error) {
      console.error('❌ Failed to connect to Slack:', error.message);
      throw error;
    }
  }
}

module.exports = SlackClient;
