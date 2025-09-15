import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config';
import { User } from '../models/User';

declare global {
  namespace Express { interface Request { user?: any } }
}

export async function authRequired(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: { message: 'Missing Authorization header' }});
  }
  const token = header.split(' ')[1];
  try {
    const payload: any = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(payload.id).select('-password');
    if (!user) return res.status(401).json({ success:false, error: { message: 'Invalid token user' }});
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ success:false, error: { message: 'Invalid or expired token' }});
  }
}
