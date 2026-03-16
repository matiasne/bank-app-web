# Bank Application - COBOL to Web App

A modern banking application built with Next.js, TypeScript, and PostgreSQL, designed to modernize legacy COBOL banking systems while maintaining enterprise-grade reliability and security.

## 🏦 Features

- **Modern Web Interface**: Clean, responsive UI built with shadcn/ui components
- **Account Management**: View balances, transaction history, and account details
- **Fund Transfers**: Secure money transfers between accounts
- **Transaction History**: Detailed transaction logs with filtering and search
- **User Authentication**: Secure login and registration system
- **Legacy Integration**: Designed to work alongside existing COBOL systems
- **Real-time Updates**: Live balance and transaction updates

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Runtime**: Node.js

## 📋 Prerequisites

Before running this application, ensure you have:

- Node.js 18.0.0 or higher
- PostgreSQL database
- npm or yarn package manager

## 🚀 Getting Started

1. **Clone and install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your database connection string and other configuration.

3. **Set up the database**:
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Push database schema
   npm run db:push
   
   # Seed the database with sample data
   npm run db:seed
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser** and navigate to `http://localhost:3000`

## 📁 Project Structure

```
├── src/
│   ├── app/                 # Next.js App Router pages
│   ├── components/          # Reusable UI components
│   │   └── ui/             # shadcn/ui components
│   ├── lib/                # Utility functions and configurations
│   └── types/              # TypeScript type definitions
├── prisma/                 # Database schema and migrations
├── public/                 # Static assets
└── ...config files
```

## 🗄️ Database Schema

The application uses the following main entities:

- **Users**: Customer account holders
- **Accounts**: Bank accounts (Checking, Savings, Credit)
- **Transactions**: Financial transactions between accounts

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema changes to database
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with sample data

## 🔒 Security Features

- Input validation and sanitization
- SQL injection protection via Prisma ORM
- Environment variable configuration
- Secure password handling (when authentication is implemented)
- CORS configuration for production

## 🏗️ Architecture Decisions

### COBOL Legacy Integration
This application is designed with COBOL legacy system integration in mind:

- **Data Layer Compatibility**: Database schema designed to work with existing COBOL data structures
- **API Design**: RESTful APIs that can be consumed by COBOL systems via HTTP calls
- **Transaction Processing**: Maintains ACID properties essential for banking operations
- **Error Handling**: Comprehensive error handling for system integration scenarios

### Modern Web Standards
- **Component-Based Architecture**: Reusable React components with TypeScript
- **Server-Side Rendering**: Next.js App Router for optimal performance
- **Progressive Enhancement**: Works with JavaScript disabled for basic functionality
- **Responsive Design**: Mobile-first approach for all devices

## 🚀 Production Deployment

1. **Environment Setup**:
   - Set `NODE_ENV=production`
   - Configure production database
   - Set secure session secrets

2. **Build and Deploy**:
   ```bash
   npm run build
   npm run start
   ```

3. **Database Migration**:
   ```bash
   npm run db:migrate
   ```

## 📚 Development Guidelines

### Code Style
- ESLint and Prettier configured for consistent code formatting
- TypeScript strict mode enabled
- Component naming follows PascalCase convention
- File naming follows kebab-case convention

### Git Workflow
- Use conventional commits for clear change history
- Branch naming: `feature/description`, `bugfix/description`
- Pull requests required for main branch changes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes following the coding guidelines
4. Add tests for new functionality
5. Submit a pull request

## 📝 License

This project is private and proprietary. All rights reserved.

## 📞 Support

For technical support or questions about COBOL integration, please contact the development team.

---

**Note**: This application represents a modern approach to banking software while respecting the reliability and proven track record of COBOL-based systems. The architecture allows for gradual migration and integration with existing legacy infrastructure.