import jwt from "jsonwebtoken";
import { NotFoundErrorException } from "../../common/utils/response/error.response.js";

export const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization; // "Bearer as algo and token" [Bearer ,token]
  if (!header?.startsWith("Bearer ")) {
    return NotFoundErrorException("Missing token");
  }

  const token = header.split(" ")[1];

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  // decoded will include userId
  req.user = { userId: decoded.userId }; // now every request will contain info about user
// to jump to main route to execute
  return next(); 
};