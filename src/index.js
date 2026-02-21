require('dotenv').config();
const { App } = require('@slack/bolt');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN,
  port: process.env.PORT || 3000
});

app.message('hello', async ({ message, say }) => {
  await say(`Hey there <@${message.user}>!`);
});

app.command('/cursor', async ({ command, ack, respond }) => {
  await ack();
  await respond(`Cursor is connected! Command received: ${command.text}`);
});

app.event('app_mention', async ({ event, say }) => {
  await say(`Hello <@${event.user}>, Cursor is listening!`);
});

(async () => {
  await app.start();
  console.log('⚡️ Cursor Slack Bot is running!');
  console.log('Connected to Slack workspace');
})();
