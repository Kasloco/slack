const { sendSlackMessage } = require('./src/index');

async function postLink() {
  try {
    console.log('📤 Posting link to artificial-intelligence channel...\n');
    
    const link = 'https://x.com/morganlinton/status/2031795683897077965?s=20';
    
    const result = await sendSlackMessage(link);
    
    console.log('\n✅ Link posted successfully!');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Failed to post message:', error.message);
    if (error.data) {
      console.error('Error details:', JSON.stringify(error.data, null, 2));
    }
    process.exit(1);
  }
}

postLink();
