import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { User } from '@/models/User';
import { Transaction } from '@/models/Transaction';
import { verifyToken } from '@/lib/auth.server';

export async function POST(request: Request) {
  try {
    // Authenticate user
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const user = await verifyToken(token);
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const { amount, withdrawalMethod } = await request.json();

    // Validate input
    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: 'Please provide a valid amount' },
        { status: 400 }
      );
    }

    if (!withdrawalMethod) {
      return NextResponse.json(
        { error: 'Please select a withdrawal method' },
        { status: 400 }
      );
    }

    // Connect to database
    await connectToDatabase();

    // Check if user has sufficient balance
    const currentUser = await User.findById(user.id).select('balance');
    if (!currentUser || currentUser.balance < Number(amount)) {
      return NextResponse.json(
        { error: 'Insufficient balance' },
        { status: 400 }
      );
    }

    // Create transaction record
    const transaction = await Transaction.create({
      userId: user.id,
      amount: Number(amount),
      type: 'withdrawal',
      status: 'pending',
      description: `Withdrawal via ${withdrawalMethod}`,
    });

    // In a real app, you would integrate with a payment processor here
    // For now, we'll simulate a successful payment after a short delay
    // In production, this would be handled by webhooks from the payment processor

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Update transaction status to completed
    transaction.status = 'completed';
    await transaction.save();

    // Update user balance (subtract amount)
    const updatedUser = await User.findByIdAndUpdate(
      user.id,
      { $inc: { balance: -Number(amount) } },
      { new: true }
    ).select('-password');

    return NextResponse.json(
      {
        message: 'Withdrawal successful',
        transaction: {
          id: transaction._id,
          amount: transaction.amount,
          type: transaction.type,
          status: transaction.status,
          createdAt: transaction.createdAt
        },
        user: {
          id: updatedUser._id,
          email: updatedUser.email,
          firstName: updatedUser.firstName,
          lastName: updatedUser.lastName,
          balance: updatedUser.balance
        }
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Withdrawal error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}