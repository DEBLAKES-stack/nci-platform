import mongoose, { Schema, Document } from 'mongoose';

export interface ITransaction extends Document {
  userId: mongoose.Types.ObjectId;
  amount: number;
  type: 'deposit' | 'withdrawal' | 'referral_bonus' | 'grant_disbursement' | 'subscription_fee';
  status: 'pending' | 'completed' | 'failed';
  description?: string;
  referenceId?: string; // External reference ID (e.g., bank transaction ID)
  createdAt: Date;
  updatedAt: Date;
}

const TransactionSchema = new Schema<ITransaction>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    type: {
      type: String,
      enum: ['deposit', 'withdrawal', 'referral_bonus', 'grant_disbursement', 'subscription_fee'],
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'pending'
    },
    description: { type: String },
    referenceId: { type: String },
  },
  { timestamps: true }
);

export const Transaction = mongoose.models.Transaction || mongoose.model<ITransaction>('Transaction', TransactionSchema);