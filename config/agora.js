require('dotenv').config();

const agoraConfig = {
    appId: process.env.AGORA_APP_ID,
    appCertificate: process.env.AGORA_APP_CERTIFICATE,
    tokenExpiration: 86400 // 24 jam
};

// Strict validation
if (!agoraConfig.appId || !agoraConfig.appCertificate) {
    console.error('❌ ERROR: AGORA_APP_ID and AGORA_APP_CERTIFICATE must be set in environment variables');
    console.error('Please check your .env file');
    process.exit(1);
}

console.log('✅ Agora Configuration Loaded');
console.log('App ID:', agoraConfig.appId);
console.log('App Certificate Length:', agoraConfig.appCertificate.length);

module.exports = agoraConfig;