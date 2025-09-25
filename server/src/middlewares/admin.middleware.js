export function adminProtect(req, res, next) {
  try {
    if (!req.user) {
      return sendResponse(res, 401, "Unauthorized, login required");
    }

    const allowedRoles = ["admin"];
    if (!allowedRoles.includes(req.user.role)) {
      return sendResponse(res, 403, "Forbidden");
    }
    next();
  } catch (err) {
    console.error(err.message);
    return next(err);
  }
}
