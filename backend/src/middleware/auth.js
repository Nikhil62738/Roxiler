import jwt from 'jsonwebtoken';
import { HttpError } from '../utils/http.js';
export function authenticate(req, _res, next) {
  const token = req.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) return next(new HttpError(401, 'Authentication required'));
  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch { next(new HttpError(401, 'Invalid or expired session')); }
}
export function optionalAuthenticate(req, _res, next) {
  const token = req.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) return next();
  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch { next(new HttpError(401, 'Invalid or expired session')); }
}
export const allowRoles = (...roles) => (req, _res, next) => roles.includes(req.user?.role) ? next() : next(new HttpError(403, 'You do not have access to this resource'));
