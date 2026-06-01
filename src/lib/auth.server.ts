'use server';

import { connectToDatabase } from '@/lib/mongodb';
import { User } from '@/models/User';
import { verifyTokenSignature } from '@/lib/auth';

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  // Add any other fields you need from the user
}

// Verify JWT token and return user data (server-only)
export async function verifyToken(token: string): Promise<AuthUser | null> {
  try {
    if (!token) return null;

    const decoded = verifyTokenSignature(token);
    if (!decoded) return null;

    // Connect to database
    await connectToDatabase();

    // Find user by id
    const user = await User.findById(decoded.userId).select('-password');
    if (!user) return null;

    return {
      id: user._id.toString(),
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    };
  } catch (error) {
    console.error('Token verification error:', error);
    return null;
  }
}

// Middleware to protect routes (for use in server components or route handlers)
export async function authenticateRequest(request: Request) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  if (!token) {
    return null;
  }
  return verifyToken(token);
}