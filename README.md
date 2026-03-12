# Cursor-Slack Integration

Send messages from Cursor to Slack, with full support for custom bot avatars.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create your `.env` file**
   ```bash
   cp .env.example .env
   ```
   Fill in `SLACK_BOT_TOKEN` and `SLACK_CHANNEL_ID` (see `.env.example` for details).

3. **Test the connection**
   ```bash
   npm test
   ```

## Setting a Custom Avatar

There are two ways to give the bot a real picture instead of the default blank silhouette.

### Option 1 — Per-message avatar via `DEFAULT_ICON_URL` (recommended)

Add `DEFAULT_ICON_URL` to your `.env` file pointing to a publicly accessible image:

```env
DEFAULT_ICON_URL=https://example.com/cursor-avatar.png
```

This image will appear as the bot's avatar on every message it sends. Use a square PNG or JPG, ideally 512×512 px.

**Required Slack scope:** `chat:write.customize`

To add this scope:
1. Go to [https://api.slack.com/apps](https://api.slack.com/apps) and open your app.
2. Navigate to **OAuth & Permissions → Scopes → Bot Token Scopes**.
3. Add `chat:write.customize`.
4. Click **Reinstall to Workspace**.

### Option 2 — Upload a profile picture to the bot user account

This sets the bot's actual Slack profile picture (shown on the profile page and in member directories).

```bash
# From a URL
node src/set-avatar.js https://example.com/cursor-avatar.png

# From a local file
node src/set-avatar.js ./my-avatar.png
```

Or use the npm script:
```bash
npm run set-avatar -- https://example.com/cursor-avatar.png
```

**Required Slack scope:** `users.profile:write`

To add this scope:
1. Go to [https://api.slack.com/apps](https://api.slack.com/apps) and open your app.
2. Navigate to **OAuth & Permissions → Scopes → User Token Scopes** (not Bot Token Scopes).
3. Add `users.profile:write`.
4. Click **Reinstall to Workspace**.

> **Tip:** For the most complete result, use both options — Option 2 for the profile page and Option 1 so the avatar appears on every message.

## Usage

```javascript
const { sendSlackMessage, sendCodeSnippet, sendRichMessage } = require('./src/index');

// Simple message (uses DEFAULT_ICON_URL or DEFAULT_ICON_EMOJI from .env)
await sendSlackMessage('Hello from Cursor!');

// Override the avatar for a single message
await sendSlackMessage('Hello!', {
  iconUrl: 'https://example.com/cursor-avatar.png',
});

// Code snippet
await sendCodeSnippet({
  code: 'console.log("hello");',
  language: 'javascript',
  title: 'Example',
});

// Rich formatted message
await sendRichMessage({
  title: 'Deployment Successful',
  message: 'v1.2.3 is live in production.',
  fields: [
    { title: 'Environment', value: 'Production' },
    { title: 'Status', value: '✅ Healthy' },
  ],
});
```

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `SLACK_BOT_TOKEN` | Yes* | Bot token starting with `xoxb-` |
| `SLACK_CHANNEL_ID` | Yes* | Channel to post messages to |
| `SLACK_WEBHOOK_URL` | Yes* | Incoming webhook URL (alternative to bot token) |
| `DEFAULT_USERNAME` | No | Display name for the bot (default: `Cursor`) |
| `DEFAULT_ICON_URL` | No | URL to a custom avatar image |
| `DEFAULT_ICON_EMOJI` | No | Fallback emoji when no `DEFAULT_ICON_URL` is set (default: `:robot_face:`) |

\* Either `SLACK_BOT_TOKEN` + `SLACK_CHANNEL_ID`, or `SLACK_WEBHOOK_URL` must be provided.
