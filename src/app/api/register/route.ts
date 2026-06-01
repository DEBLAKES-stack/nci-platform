import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { connectToDatabase } from '@/lib/mongodb';
import { User } from '@/models/User';

export async function POST(request: Request) {
  try {
    console.log('=== REGISTRATION ENDPOINT HIT ===');

    const { firstName, lastName, email, password, referralCode } = await request.json();

    console.log('Received registration data:', {
      firstName,
      lastName,
      email,
      password: password ? '***HIDDEN***' : 'NOT PROVIDED',
      referralCode: referralCode || 'NOT PROVIDED'
    });

    // Validate input
    if (!firstName || !lastName || !email || !password) {
      console.log('Validation failed: Missing required fields');
      return NextResponse.json(
        { error: 'Please provide all required fields (first name, last name, email, password)' },
        { status: 400 }
      );
    }

    // Connect to database
    console.log('Connecting to database...');
    await connectToDatabase();
    console.log('Database connected successfully');

    // Check if user already exists
    console.log('Checking if user already exists with email:', email);
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      console.log('User already exists with email:', email);
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      );
    }

    // Hash password
    console.log('Hashing password...');
    const hashedPassword = await bcrypt.hash(password, 12);
    console.log('Password hashed successfully');

    // Create new user
    console.log('Creating new user in database...');
    const user = await User.create({
      firstName,
      lastName,
      email: email.toLowerCase(),
      password: hashedPassword,
      referralCode: referralCode || null,
      referralCodeUsed: referralCode || null,
    });

    console.log('User created successfully with ID:', user._id);

    // Generate JWT token
    console.log('Generating JWT token...');
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '7d' }
    );

    // Remove password from response
    const userWithoutPassword = user.toObject();
    delete userWithoutPassword.password;

    console.log('Registration process completed successfully');

    return NextResponse.json(
      {
        message: 'User registered successfully',
        user: userWithoutPassword,
        token
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('=== REGISTRATION ERROR ===');
    console.error('Error details:', error);
    return NextResponse.json(
      { error: 'Internal server error during registration' },
      { status: 500 }
    );
  }
}