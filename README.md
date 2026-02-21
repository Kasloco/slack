# Cursor Slack Integration

A complete integration setup to connect Cursor with Slack, enabling bot functionality, messaging, and workspace communication.

## Features

- ✅ Slack Bot with Socket Mode
- ✅ Message handling and responses
- ✅ Slash commands support
- ✅ App mentions and events
- ✅ Direct messaging capabilities
- ✅ Connection testing utilities

## Prerequisites

Before setting up the integration, you need to create a Slack App:

1. Go to [Slack API Apps](https://api.slack.com/apps)
2. Click "Create New App" → "From scratch"
3. Name your app (e.g., "Cursor Integration") and select your workspace

## Setup Instructions

### Step 1: Configure Your Slack App

#### Enable Socket Mode
1. Go to **Settings** → **Socket Mode**
2. Enable Socket Mode
3. Generate an App-Level Token with `connections:write` scope
4. Save this token (starts with `xapp-`)

#### Configure OAuth & Permissions
1. Go to **Features** → **OAuth & Permissions**
2. Add these Bot Token Scopes:
   - `channels:history`
   - `channels:read`
   - `chat:write`
   - `commands`
   - `app_mentions:read`
3. Install the app to your workspace
4. Copy the Bot User OAuth Token (starts with `xoxb-`)

#### Enable Event Subscriptions
1. Go to **Features** → **Event Subscriptions**
2. Enable Events
3. Subscribe to these bot events:
   - `message.channels`
   - `app_mention`

#### Create Slash Command (Optional)
1. Go to **Features** → **Slash Commands**
2. Create a new command: `/cursor`
3. Add a description and usage hint

### Step 2: Set Up Environment Variables

#### Option A: Using Cursor Dashboard (Recommended for Cloud Agents)
1. Go to Cursor Dashboard → **Cloud Agents** → **Secrets**
2. Add these secrets:
   - `SLACK_BOT_TOKEN` - Your bot token (xoxb-...)
   - `SLACK_APP_TOKEN` - Your app token (xapp-...)
   - `SLACK_SIGNING_SECRET` - From Basic Information page
   - `SLACK_CHANNEL_ID` - (Optional) Default channel ID

#### Option B: Using .env File (Local Development)
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Fill in your credentials in the `.env` file

### Step 3: Install Dependencies

#### For Node.js:
```bash
npm install
```

#### For Python:
```bash
pip install -r requirements.txt
```

### Step 4: Test the Connection

#### Node.js:
```bash
npm run start
# Or test connection only:
node src/test_connection.js
```

#### Python:
```bash
python src/slack_bot.py
```

## Usage

### Sending Messages

The bot will respond to:
- Messages containing "hello"
- The `/cursor` slash command
- When the bot is mentioned with `@Cursor Integration`

### Testing the Connection

Run the test script to verify your credentials:

```bash
node src/test_connection.js
```

You should see:
```
✅ Connected to Slack!
Bot User ID: U1234567890
Team: Your Workspace Name
```

## Project Structure

```
.
├── src/
│   ├── index.js              # Main Node.js bot application
│   ├── slack_bot.py          # Python bot implementation
│   ├── slack_client.js       # Slack API client wrapper
│   └── test_connection.js    # Connection testing utility
├── config.json               # App configuration
├── package.json              # Node.js dependencies
├── requirements.txt          # Python dependencies
├── .env.example              # Environment variables template
└── README.md                 # This file
```

## Troubleshooting

### "Invalid token" error
- Verify your tokens are correct in `.env` or Cursor Secrets
- Ensure tokens haven't been regenerated in Slack App settings
- Check that the bot is installed in your workspace

### "Not connected" message
- Ensure Socket Mode is enabled in your Slack App
- Verify you have an App-Level Token with `connections:write` scope
- Check that all required scopes are added to your bot

### Bot doesn't respond
- Invite the bot to the channel: `/invite @Cursor Integration`
- Verify Event Subscriptions are enabled
- Check that bot events are subscribed correctly

## API Reference

### SlackClient Methods

- `sendMessage(channel, text, blocks)` - Send a message to a channel
- `getChannels()` - List all channels
- `getUserInfo(userId)` - Get user information
- `testConnection()` - Test if credentials are valid

## Security Notes

- Never commit `.env` file to version control
- Use Cursor Dashboard Secrets for production/cloud environments
- Rotate tokens regularly
- Use least-privilege scopes necessary

## Next Steps

Once connected, you can:
- Customize message handlers in `src/index.js` or `src/slack_bot.py`
- Add new slash commands
- Integrate with Cursor-specific workflows
- Set up automated notifications
- Build custom Slack app features

## Support

For issues with:
- Slack API: [Slack API Documentation](https://api.slack.com/docs)
- Slack Bolt: [Bolt Framework](https://slack.dev/bolt-js/)
- This integration: Check the troubleshooting section above
