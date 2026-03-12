const {
  sendSlackMessage,
  sendCodeSnippet,
  sendRichMessage,
} = require('../src/index');

async function examples() {
  console.log('Running Cursor-Slack integration examples...\n');

  console.log('Example 1: Simple text message');
  await sendSlackMessage('Hello from Cursor! 👋');
  console.log('');

  console.log('Example 2: Message with a custom per-message avatar');
  await sendSlackMessage('Hello with a custom avatar!', {
    iconUrl: 'https://example.com/cursor-avatar.png',
  });
  console.log('');

  console.log('Example 3: Code snippet');
  await sendCodeSnippet({
    code: `function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('World'));`,
    language: 'javascript',
    title: '📝 JavaScript Example',
  });
  console.log('');

  console.log('Example 4: Rich formatted message');
  await sendRichMessage({
    title: '🚀 Deployment Successful',
    message: 'Your application has been deployed to production!',
    fields: [
      { title: 'Environment', value: 'Production' },
      { title: 'Version', value: 'v1.2.3' },
      { title: 'Status', value: '✅ Healthy' },
    ],
  });
  console.log('');

  console.log('Example 5: Custom formatted message with blocks');
  await sendSlackMessage({
    text: 'Pull Request Notification',
    blocks: [
      {
        type: 'header',
        text: {
          type: 'plain_text',
          text: '🔔 New Pull Request',
        },
      },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: '*PR #123:* Add Slack integration\n*Author:* @developer\n*Status:* Ready for review',
        },
      },
      {
        type: 'section',
        fields: [
          {
            type: 'mrkdwn',
            text: '*Branch:*\n`feature/slack-integration`',
          },
          {
            type: 'mrkdwn',
            text: '*Changes:*\n+245 -12',
          },
        ],
      },
    ],
  });
  console.log('');

  console.log('✅ All examples completed! Check your Slack channel.');
}

examples().catch(error => {
  console.error('Error running examples:', error);
  process.exit(1);
});
