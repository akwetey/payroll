import { Request, Response, NextFunction } from 'express';

export const permit = (allowRoles: string[]) => (req: Request, res: Response, next: NextFunction) => {
  const user = req.user;
  if (!user) return res.status(401).json({ success:false, error: { message: 'Not authenticated' }});
  if (allowRoles.includes(user.role)) return next();
  return res.status(403).json({ success:false, error: { message: 'Forbidden: insufficient privileges' }});
};
