
// middleware/authorizeMiddleware.js

export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      // 1. Check if user exists (set by authMiddleware)
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized: No user data"
        });
      }

      // 2. Check role
      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: `Access denied. Allowed roles: ${allowedRoles.join(", ")}`
        });
      }

      // 3. Allow access
      next();

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Authorization failed",
        error: error.message
      });
    }
  };
};