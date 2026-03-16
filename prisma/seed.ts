import { PrismaClient, AccountType, TransactionType, TransactionStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // Create sample users
  const hashedPassword = await bcrypt.hash('password123', 10)
  
  const user1 = await prisma.user.upsert({
    where: { email: 'john.doe@example.com' },
    update: {},
    create: {
      email: 'john.doe@example.com',
      firstName: 'John',
      lastName: 'Doe',
      password: hashedPassword,
    },
  })

  const user2 = await prisma.user.upsert({
    where: { email: 'jane.smith@example.com' },
    update: {},
    create: {
      email: 'jane.smith@example.com',
      firstName: 'Jane',
      lastName: 'Smith',
      password: hashedPassword,
    },
  })

  // Create sample accounts
  const checkingAccount1 = await prisma.account.create({
    data: {
      userId: user1.id,
      accountNumber: '1001234567',
      accountType: AccountType.CHECKING,
      balance: 2500.00,
    },
  })

  const savingsAccount1 = await prisma.account.create({
    data: {
      userId: user1.id,
      accountNumber: '2001234567',
      accountType: AccountType.SAVINGS,
      balance: 10000.00,
    },
  })

  const checkingAccount2 = await prisma.account.create({
    data: {
      userId: user2.id,
      accountNumber: '1001234568',
      accountType: AccountType.CHECKING,
      balance: 1500.00,
    },
  })

  // Create sample transactions
  await prisma.transaction.create({
    data: {
      fromAccountId: checkingAccount1.id,
      toAccountId: savingsAccount1.id,
      amount: 500.00,
      type: TransactionType.TRANSFER,
      status: TransactionStatus.COMPLETED,
      description: 'Transfer to savings',
    },
  })

  await prisma.transaction.create({
    data: {
      toAccountId: checkingAccount1.id,
      amount: 1000.00,
      type: TransactionType.DEPOSIT,
      status: TransactionStatus.COMPLETED,
      description: 'Salary deposit',
    },
  })

  await prisma.transaction.create({
    data: {
      fromAccountId: checkingAccount2.id,
      amount: 200.00,
      type: TransactionType.WITHDRAWAL,
      status: TransactionStatus.COMPLETED,
      description: 'ATM withdrawal',
    },
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })