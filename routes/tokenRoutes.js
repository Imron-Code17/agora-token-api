const express = require('express');
const { generateToken } = require('../controllers/tokenController');
const { validateTokenRequest } = require('../middleware/validation');

const router = express.Router();

router.post('/token-generate', validateTokenRequest, generateToken);

router.get('/validate-token-format', (req, res) => {
    const { token } = req.query;

    if (!token) {
        return res.status(400).json({
            code: 400,
            message: 'Token parameter required'
        });
    }
    const isValidFormat = token.startsWith('006') && token.length > 50;
    const appIdFromToken = token.substring(3, 35);

    res.json({
        valid_format: isValidFormat,
        token_length: token.length,
        extracted_app_id: appIdFromToken,
        your_app_id: process.env.AGORA_APP_ID,
        match: appIdFromToken === process.env.AGORA_APP_ID,
        note: 'Format validation only. Real validation happens when joining channel.'
    });
});

module.exports = router;