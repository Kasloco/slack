const { validateConfig } = require('./config');
const {
  sendSlackMessage,
  sendCodeSnippet,
  sendRichMessage,
} = require('./slack-client');

try {
  validateConfig();
  console.log('✅ Configuration validated successfully');
} catch (error) {
  console.error('❌ Configuration error:', error.message);
  console.error('\nPlease check your .env file and ensure all required variables are set.');
  console.error('See .env.example for reference.');
  process.exit(1);
}

module.exports = {
  sendSlackMessage,
  sendCodeSnippet,
  sendRichMessage,
};
