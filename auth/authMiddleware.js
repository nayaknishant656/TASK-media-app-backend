const jwt = require('jsonwebtoken');

/**
 * Modular Header Verification Middleware
 * Verifies the 'x-auth-token' header for every protected request.
 * If authorized, it passes control to the next route handler.
 * If unauthorized, it returns a 401 status code.
 */
module.exports = function (req, res, next) {
    // Skip token verification for OPTIONS requests (CORS preflight)
    if (req.method === 'OPTIONS') {
        return next();
    }

    // Get token from header
    const token = req.header('x-auth-token');

    // Check if token exists
    if (!token) {
        return res.status(401).json({
            success: false,
            msg: 'No authentication token provided, access denied.'
        });
    }

    // Verify token
    try {
        const secret = process.env.JWT_SECRET || 'secret';
        const decoded = jwt.verify(token, secret);

        // Add user info from payload to request object
        req.user = decoded.user;

        // Verification successful, proceed to respective route
        next();
    } catch (err) {
        console.error('Token Verification Error:', err.message);
        res.status(401).json({
            success: false,
            msg: 'Login successful, but token verification failed. Please contact support.'
        });
    }
};
