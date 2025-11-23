const validateTokenRequest = (req, res, next) => {
    const { channel_name } = req.body;

    if (!channel_name || channel_name.trim() === '') {
        return res.status(400).json({
            code: 400,
            message: 'channel_name is required'
        });
    }

    if (channel_name.length > 64) {
        return res.status(400).json({
            code: 400,
            message: 'channel_name must be less than 64 characters'
        });
    }

    next();
};

module.exports = {
    validateTokenRequest
};