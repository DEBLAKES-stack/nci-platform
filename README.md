# NCI Platform - National Cancer Institute

A modern responsive web platform for healthcare and financial management inspired by investment/referral platforms.

## Features

- **Landing Page** with hero section, statistics, testimonials, and FAQ
- **Authentication System** with login, registration, referral codes, and password recovery
- **User Dashboard** with wallet balance, referral statistics, transaction history, deposit/withdrawal pages, and profile settings
- **Admin Dashboard** for user management, analytics, withdrawal approval, deposit management, and referral tracking
- **Responsive Design** with dark/light mode support
- **Modern UI** with Tailwind CSS, glassmorphism effects, and smooth animations
- **Secure Authentication** with JWT sessions
- **Referral System** with tracking and rewards
- **Real-time Notifications** (placeholder for future implementation)

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **State Management**: React Context/Zustand (planned)
- **Charting**: Recharts (for admin analytics)
- **Icons**: Heroicons
- **UI Components**: Headless UI

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB Atlas or local MongoDB instance
- Git

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/nci-platform.git
   cd nci-platform
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` and add your MongoDB URI and JWT secret.

4. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the application.

### Environment Variables

Create a `.env.local` file in the root directory with the following variables:

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT token signing |
| `NEXT_PUBLIC_APP_URL` | Base URL of the application (e.g., http://localhost:3000) |
| `NODE_ENV` | Environment (development/production) |

## API Routes

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset

### Transactions

- `POST /api/transactions/deposit` - Process a deposit
- `POST /api/transactions/withdraw` - Process a withdrawal

## Project Structure

```
src/
├─ app/                 # Next.js app router
│  ├─ (public)/         # Public routes (landing page, auth)
│  ├─ dashboard/        # User dashboard routes
│  ├─ admin/            # Admin dashboard routes
│  ├─ api/              # API routes
│  │  ├─ auth/          # Authentication endpoints
│  │  └─ transactions/  # Transaction endpoints
│  ├─ layout.tsx        # Root layout
│  └─ page.tsx          # Home page
├─ components/          # Reusable components
│  ├─ sections/         # Landing page sections
│  ├─ dashboard/        # Dashboard-specific components
│  ├─ layout/           # Layout components (header, footer)
│  └─ ui/               # Primitive UI components (button, card)
├─ lib/                 # Utilities and helpers
├─ models/              # MongoDB models
└─ middleware.ts        # Authentication middleware
```

## Key Features Explained

### Authentication System

- JWT-based authentication with secure cookie storage
- Password hashing using bcrypt
- Email verification (placeholder)
- Password reset functionality
- Referral code system during registration

### Wallet & Transactions

- Secure deposit and withdrawal processing
- Transaction history tracking
- Balance management with real-time updates
- Multiple payment methods (bank transfer, card, PayPal, crypto)

### Referral System

- Unique referral codes for each user
- Tracking of successful referrals
- Referral bonuses and rewards
- Shareable referral links

### Admin Dashboard

- User management (view, edit, delete accounts)
- Platform analytics and metrics
- Withdrawal and deposit approval workflows
- Referral activity monitoring

## Security Features

- Environment-based configuration
- Password hashing (bcrypt)
- JWT token expiration
- Input validation on all API routes
- Protected routes middleware
- CORS protection (via Next.js)
- SQL injection prevention (using MongoDB)

## Future Enhancements

- Email integration for notifications and verification
- Real-time updates using WebSockets
- Advanced analytics and reporting
- Multi-factor authentication
- Audit logging for admin actions
- Mobile application (React Native)
- Payment processor integration (Stripe, PayPal)
- KYC/AML compliance features
- Multi-language support

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgements

- Inspired by modern healthcare and financial platforms
- Built with Next.js and Tailwind CSS
- Icons provided by Heroicons
- UI components from Headless UI