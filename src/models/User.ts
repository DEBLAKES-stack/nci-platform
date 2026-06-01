import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  referralCode?: string | null;
  referralCodeUsed?: string | null;
  isVerified: boolean;
  verificationToken?: string;
  verificationTokenExpires?: Date;
  resetPasswordToken?: string;
  resetPasswordTokenExpires?: Date;
  balance: number; // Wallet balance in USD
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    referralCode: { type: String, unique: true, sparse: true },
    referralCodeUsed: { type: String, default: null },
    isVerified: { type: Boolean, default: false },
    verificationToken: { type: String },
    verificationTokenExpires: { type: Date },
    resetPasswordToken: { type: String },
    resetPasswordTokenExpires: { type: Date },
    balance: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Generate a referral code before saving if not provided
UserSchema.pre<IUser>('save', function(this: IUser, next: any) {
  if (!this.referralCode) {
    // Generate a random 6-character uppercase alphanumeric code
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    this.referralCode = code;
  }
  next();
});

export const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);