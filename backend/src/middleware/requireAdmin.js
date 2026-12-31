import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import { env } from '../config/env.js';

export async function requireAdmin(req, res, next) {
  try {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Admin authentication required.'
      });
    }

    const token = authorization.slice(7).trim();

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Invalid authentication token.'
      });
    }

    let decoded;

    try {
      decoded = jwt.verify(token, env.JWT_SECRET);
    } catch {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired session. Please login again.'
      });
    }

    if (
      typeof decoded !== 'object' ||
      !decoded.sub ||
      decoded.role !== 'admin'
    ) {
      return res.status(401).json({
        success: false,
        message: 'Invalid admin session.'
      });
    }

    const admin = await Admin.findOne({
      _id: decoded.sub,
      isActive: true
    }).select('_id name email role');

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Admin account not found or inactive.'
      });
    }

    req.admin = admin;

    next();
  } catch (error) {
    next(error);
  }
}