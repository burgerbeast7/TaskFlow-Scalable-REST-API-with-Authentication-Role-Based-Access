const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clean existing data
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();
  console.log('🧹 Cleared existing data');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@taskapi.com',
      password: adminPassword,
      role: 'admin',
    },
  });
  console.log(`👤 Created admin: ${admin.email}`);

  // Create regular user
  const userPassword = await bcrypt.hash('user123', 12);
  const user = await prisma.user.create({
    data: {
      name: 'John Doe',
      email: 'john@taskapi.com',
      password: userPassword,
      role: 'user',
    },
  });
  console.log(`👤 Created user: ${user.email}`);

  // Create sample tasks for admin
  const adminTasks = await Promise.all([
    prisma.task.create({
      data: {
        title: 'Setup CI/CD Pipeline',
        description: 'Configure GitHub Actions for automated testing and deployment',
        status: 'in_progress',
        userId: admin.id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Write API Documentation',
        description: 'Complete Swagger docs for all endpoints',
        status: 'completed',
        userId: admin.id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Database Optimization',
        description: 'Add indexes and optimize slow queries',
        status: 'pending',
        userId: admin.id,
      },
    }),
  ]);
  console.log(`📋 Created ${adminTasks.length} tasks for admin`);

  // Create sample tasks for user
  const userTasks = await Promise.all([
    prisma.task.create({
      data: {
        title: 'Build Login Page',
        description: 'Create a responsive login page with form validation',
        status: 'completed',
        userId: user.id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Implement Dashboard',
        description: 'Build the main dashboard with task overview widgets',
        status: 'in_progress',
        userId: user.id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Add Dark Mode',
        description: 'Implement theme switching for the frontend',
        status: 'pending',
        userId: user.id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Unit Testing',
        description: 'Write unit tests for authentication flow',
        status: 'pending',
        userId: user.id,
      },
    }),
  ]);
  console.log(`📋 Created ${userTasks.length} tasks for user`);

  console.log('\n✅ Seed completed successfully!');
  console.log('\n📧 Test Credentials:');
  console.log('   Admin: admin@taskapi.com / admin123');
  console.log('   User:  john@taskapi.com  / user123');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
