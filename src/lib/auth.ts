import jwt from 'jsonwebtoken';

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  // Add any other fields you need from the user
}

// Verify JWT token signature only (client-safe)
export function verifyTokenSignature(token: string): { userId: string } | null {
  try {
    if (!token) return null;

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'fallback_secret'
    ) as { userId: string };

    return decoded;
  } catch (error) {
    console.error('Token verification error:', error);
    return null;
  }
}