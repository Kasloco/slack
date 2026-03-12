# Cursor-Slack Integration Guide

This guide walks you through connecting Slack to Cursor to enable notifications, updates, and integrations between the two platforms.

## Overview

This integration allows you to:
- Send notifications from Cursor to Slack channels
- Receive updates about code changes, builds, or deployments
- Create custom workflows between Cursor and Slack
- Share code snippets and updates with your team

## Prerequisites

Before you begin, make sure you have:
- A Slack workspace where you have permission to install apps
- Admin access to create a Slack app
- Node.js installed (v16 or higher recommended)
- A Cursor workspace/project to integrate

## Step-by-Step Setup

### Step 1: Create a Slack App

1. Go to [https://api.slack.com/apps](https://api.slack.com/apps)
2. Click **"Create New App"**
3. Choose **"From scratch"**
4. Enter an app name (e.g., "Cursor Integration")
5. Select your workspace
6. Click **"Create App"**

### Step 2: Configure OAuth & Permissions

1. In your Slack app settings, navigate to **"OAuth & Permissions"** in the left sidebar
2. Scroll down to **"Scopes"** section
3. Under **"Bot Token Scopes"**, add the following scopes:
   - `chat:write` - Send messages as the bot
   - `chat:write.public` - Send messages to channels without joining
   - `channels:read` - View basic channel info
   - `users:read` - View people in the workspace
   - `files:write` - Upload files (optional, for code snippets)

4. Scroll up and click **"Install to Workspace"**
5. Review permissions and click **"Allow"**
6. Copy the **"Bot User OAuth Token"** (starts with `xoxb-`)
   - Save this token securely - you'll need it later

### Step 3: Get Your Slack Channel ID

1. Open Slack in your browser or desktop app
2. Navigate to the channel where you want to send messages
3. Click the channel name at the top
4. In the "About" tab, scroll down to find the **Channel ID**
5. Copy this ID (it looks like `C1234567890`)

### Step 4: Set Up Webhooks (Alternative Method)

If you prefer using webhooks instead of the OAuth token:

1. In your Slack app settings, go to **"Incoming Webhooks"**
2. Toggle **"Activate Incoming Webhooks"** to On
3. Click **"Add New Webhook to Workspace"**
4. Select the channel you want to post to
5. Click **"Allow"**
6. Copy the webhook URL (starts with `https://hooks.slack.com/services/`)

### Step 5: Configure Your Integration

1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your credentials:
   ```
   SLACK_BOT_TOKEN=xoxb-your-token-here
   SLACK_CHANNEL_ID=C1234567890
   # OR use webhook instead:
   SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
   ```

3. Keep this file secure and never commit it to version control

### Step 6: Install Dependencies

```bash
npm install
```

### Step 7: Test the Connection

Run the test script to verify your connection:

```bash
npm test
```

You should see a test message appear in your Slack channel!

## Usage

### Sending a Simple Message

```javascript
const { sendSlackMessage } = require('./src/slack-client');

await sendSlackMessage('Hello from Cursor! 🚀');
```

### Sending a Rich Message with Formatting

```javascript
await sendSlackMessage({
  text: 'Code Review Request',
  blocks: [
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: '*New Pull Request*\n`feature/new-integration` is ready for review'
      }
    }
  ]
});
```

### Sending Code Snippets

```javascript
const { sendCodeSnippet } = require('./src/slack-client');

await sendCodeSnippet({
  code: 'const hello = () => console.log("Hello, World!");',
  language: 'javascript',
  title: 'Example Code'
});
```

## Integration Options

### Option 1: Bot Token (Recommended)
- More flexible and powerful
- Can send to multiple channels
- Better rate limits
- Requires OAuth setup

### Option 2: Webhook
- Simpler setup
- Limited to one channel per webhook
- Good for basic notifications
- No additional scopes needed

## Troubleshooting

### "not_authed" or "invalid_auth" Error
- Check that your `SLACK_BOT_TOKEN` is correct
- Ensure the token starts with `xoxb-`
- Verify the app is installed in your workspace

### "channel_not_found" Error
- Verify the `SLACK_CHANNEL_ID` is correct
- Ensure the bot has been invited to the channel (type `/invite @YourBotName` in the channel)
- For private channels, the bot must be explicitly invited

### "missing_scope" Error
- Go back to OAuth & Permissions in your Slack app
- Add the required scope mentioned in the error
- Reinstall the app to your workspace

### Messages Not Appearing
- Check that the bot is in the channel
- Verify your `.env` file is in the correct location
- Check the console for error messages

## Security Best Practices

1. **Never commit your `.env` file** - It's already in `.gitignore`
2. **Rotate tokens regularly** - Regenerate tokens periodically
3. **Use environment variables** - Don't hardcode tokens in your code
4. **Limit scopes** - Only request the permissions you need
5. **Monitor usage** - Check Slack app logs for unusual activity

## Advanced Features

### Custom Notifications
Create custom notification triggers for:
- Code commits
- Build completions
- Deployment status
- Error alerts
- Code review requests

### Slash Commands
Add interactive slash commands to control Cursor from Slack.

### Interactive Components
Use buttons and menus for interactive workflows.

## Resources

- [Slack API Documentation](https://api.slack.com/)
- [Slack Block Kit Builder](https://app.slack.com/block-kit-builder)
- [Cursor Documentation](https://cursor.sh/docs)

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review Slack API logs in your app dashboard
3. Check the console output for error messages
4. Ensure all environment variables are set correctly

## Next Steps

Once connected, you can:
- Customize notification formats
- Add more integration points
- Create automated workflows
- Build interactive features

Happy integrating! 🎉
