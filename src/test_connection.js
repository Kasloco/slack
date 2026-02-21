const SlackClient = require('./slack_client');

async function testSlackConnection() {
  console.log('Testing Slack connection...\n');
  
  const slackClient = new SlackClient();
  
  try {
    const authInfo = await slackClient.testConnection();
    console.log('\n✅ Slack integration is working!');
    return true;
  } catch (error) {
    console.log('\n❌ Slack integration is NOT connected');
    console.log('Please check your credentials in the .env file');
    return false;
  }
}

testSlackConnection();
