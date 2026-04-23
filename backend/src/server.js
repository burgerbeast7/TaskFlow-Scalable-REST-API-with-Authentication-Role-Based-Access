const app = require('./app');
const config = require('./config');
const prisma = require('./config/database');

const PORT = config.port;

async function startServer() {
  try {
    // Verify database connection
    await prisma.$connect();
    console.log('✅ Database connected successfully');

    const server = app.listen(PORT, () => {
      console.log(`
╔═══════════════════════════════════════════════╗
║       Task Management API Server              ║
╠═══════════════════════════════════════════════╣
║  Environment : ${config.env.padEnd(30)}║
║  Port        : ${String(PORT).padEnd(30)}║
║  API Base    : http://localhost:${PORT}/api/v1${' '.repeat(Math.max(0, 30 - 22 - String(PORT).length))}║
║  Swagger     : http://localhost:${PORT}/api-docs${' '.repeat(Math.max(0, 30 - 23 - String(PORT).length))}║
╚═══════════════════════════════════════════════╝
      `);
    });

    // Graceful shutdown
    const gracefulShutdown = async (signal) => {
      console.log(`\n${signal} received. Shutting down gracefully...`);
      server.close(async () => {
        await prisma.$disconnect();
        console.log('Database disconnected. Server closed.');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    await prisma.$disconnect();
    process.exit(1);
  }
}

startServer();
