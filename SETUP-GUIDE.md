# Quick Setup Guide

Follow these steps to connect Cursor to Slack in under 5 minutes!

## 🚀 Quick Start

### 1. Create Your Slack App

Visit: [https://api.slack.com/apps](https://api.slack.com/apps)

- Click **"Create New App"** → **"From scratch"**
- Name it "Cursor Integration"
- Select your workspace
- Click **"Create App"**

### 2. Add Permissions

In your app settings:

1. Go to **"OAuth & Permissions"**
2. Scroll to **"Bot Token Scopes"**
3. Add these scopes:
   - `chat:write`
   - `chat:write.public`
   - `channels:read`
   - `users:read`

### 3. Install to Workspace

1. Click **"Install to Workspace"** at the top
2. Click **"Allow"**
3. Copy your **Bot User OAuth Token** (starts with `xoxb-`)

### 4. Get Your Channel ID

1. Open Slack, go to your channel
2. Click the channel name → **About tab**
3. Scroll down and copy the **Channel ID** (like `C1234567890`)

### 5. Configure the Integration

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env and add your credentials
# SLACK_BOT_TOKEN=xoxb-your-token-here
# SLACK_CHANNEL_ID=C1234567890
```

### 6. Install Dependencies

```bash
npm install
```

### 7. Test the Connection

```bash
npm test
```

You should see a success message in your Slack channel! 🎉

## 📝 Next Steps

- Check out `examples/basic-usage.js` for usage examples
- Read the full `README.md` for advanced features
- Customize notifications for your workflow

## ⚠️ Common Issues

**Bot not posting messages?**
- Invite the bot to your channel: `/invite @YourBotName`

**"invalid_auth" error?**
- Double-check your token in `.env`
- Make sure it starts with `xoxb-`

**"channel_not_found" error?**
- Verify your Channel ID is correct
- Ensure the bot is invited to the channel

## 🔐 Security Note

Never commit your `.env` file! It contains sensitive tokens.
The `.gitignore` file already excludes it.

---

Need help? Check the full README.md for detailed troubleshooting!
