/**
 * Sets the Slack bot's profile picture by uploading an image from a URL or local file path.
 *
 * Usage:
 *   node src/set-avatar.js <image-url-or-path>
 *
 * Requirements:
 *   - SLACK_BOT_TOKEN must be set in .env
 *   - Bot token must have the users.profile:write scope
 *
 * Note: This updates the profile picture of the bot user account itself,
 * which is different from the per-message icon_url. The profile picture
 * shows in the bot's profile page and directory listings.
 */

require('dotenv').config();
const { WebClient } = require('@slack/web-api');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const SUPPORTED_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.gif', '.webp'];

async function downloadImageAsBuffer(url) {
  const response = await axios.get(url, { responseType: 'arraybuffer' });
  return Buffer.from(response.data);
}

function getImageBuffer(source) {
  const isUrl = source.startsWith('http://') || source.startsWith('https://');
  if (isUrl) {
    return downloadImageAsBuffer(source);
  }

  const resolvedPath = path.resolve(source);
  if (!fs.existsSync(resolvedPath)) {
    throw new Error(`File not found: ${resolvedPath}`);
  }

  const ext = path.extname(resolvedPath).toLowerCase();
  if (!SUPPORTED_EXTENSIONS.includes(ext)) {
    throw new Error(`Unsupported file type "${ext}". Supported: ${SUPPORTED_EXTENSIONS.join(', ')}`);
  }

  return Promise.resolve(fs.readFileSync(resolvedPath));
}

async function setAvatar(imageSource) {
  if (!process.env.SLACK_BOT_TOKEN) {
    throw new Error('SLACK_BOT_TOKEN must be set in your .env file');
  }

  const client = new WebClient(process.env.SLACK_BOT_TOKEN);

  console.log(`📥 Loading image from: ${imageSource}`);
  const imageBuffer = await getImageBuffer(imageSource);

  console.log('📤 Uploading profile picture to Slack...');
  const result = await client.users.setPhoto({
    image: imageBuffer,
  });

  if (result.ok) {
    console.log('✅ Bot profile picture updated successfully!');
    console.log('   Note: It may take a moment for the change to appear in Slack.');
  } else {
    throw new Error(`Slack API error: ${result.error}`);
  }

  return result;
}

const imageSource = process.argv[2];

if (!imageSource) {
  console.error('Usage: node src/set-avatar.js <image-url-or-file-path>');
  console.error('');
  console.error('Examples:');
  console.error('  node src/set-avatar.js https://example.com/my-avatar.png');
  console.error('  node src/set-avatar.js ./my-avatar.png');
  process.exit(1);
}

setAvatar(imageSource)
  .then(() => process.exit(0))
  .catch(err => {
    console.error('❌ Failed to set avatar:', err.message);

    if (err.message.includes('missing_scope') || err.message.includes('not_allowed')) {
      console.error('');
      console.error('👉 Your bot token may be missing the users.profile:write scope.');
      console.error('   Go to https://api.slack.com/apps -> Your App -> OAuth & Permissions');
      console.error('   and add the users.profile:write scope, then reinstall the app.');
      console.error('');
      console.error('👉 Alternatively, use DEFAULT_ICON_URL in your .env to set a per-message');
      console.error('   avatar image without needing extra scopes (requires chat:write.customize).');
    }

    process.exit(1);
  });

module.exports = { setAvatar };
