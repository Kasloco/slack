const { validateConfig } = require('../src/config');
const { testConnection } = require('../src/slack-client');

async function runTest() {
  console.log('=================================');
  console.log('  Cursor-Slack Connection Test  ');
  console.log('=================================\n');

  try {
    console.log('Step 1: Validating configuration...');
    validateConfig();
    console.log('✅ Configuration is valid\n');

    console.log('Step 2: Testing Slack connection...');
    const success = await testConnection();

    if (success) {
      console.log('\n=================================');
      console.log('  ✅ ALL TESTS PASSED!');
      console.log('=================================\n');
      console.log('Your Cursor-Slack integration is working correctly!');
      console.log('Check your Slack channel for the test message.\n');
      process.exit(0);
    } else {
      throw new Error('Connection test failed');
    }
  } catch (error) {
    console.error('\n=================================');
    console.error('  ❌ TEST FAILED');
    console.error('=================================\n');
    console.error('Error:', error.message);
    console.error('\nTroubleshooting tips:');
    console.error('1. Make sure you have created a .env file (copy from .env.example)');
    console.error('2. Verify your SLACK_BOT_TOKEN is correct (starts with xoxb-)');
    console.error('3. Check that SLACK_CHANNEL_ID is valid');
    console.error('4. Ensure the bot is invited to the channel (/invite @YourBot)');
    console.error('5. Verify the bot has chat:write and chat:write.customize permissions\n');
    process.exit(1);
  }
}

runTest();
