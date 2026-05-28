const jwt = require("jsonwebtoken");

const protect = async (req, res, next) => {

    try {

        let token;

        // Check token exists
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {

            token = req.headers.authorization.split(" ")[1];

            // Verify token
            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            // Save user id in request
            req.user = decoded.id;

            next();

        } else {

            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });

        }

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: "Invalid token"
        });

    }

};

module.exports = protect;