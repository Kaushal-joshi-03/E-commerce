import app from './app.js';
import { connectDB, disconnectDB } from './config/db.js';
import { env } from './config/env.js';

let server;

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('[FATAL] Uncaught Exception:', err.name, err.message);
  console.error(err.stack);
  process.exit(1);
});

// Start Server after connecting to Database
const startServer = async () => {
  try {
    await connectDB();

    server = app.listen(env.port, () => {
      console.log('====================================================');
      console.log(`🚀 E-Commerce Server running in [${env.nodeEnv.toUpperCase()}] mode`);
      console.log(`📡 Listening on http://localhost:${env.port}`);
      console.log(`📖 API Documentation: http://localhost:${env.port}/api/docs`);
      console.log(`❤️  Health Check: http://localhost:${env.port}/api/v1/health`);
      console.log('====================================================');
    });
  } catch (err) {
    console.error('[FATAL] Failed to start server:', err.message);
    process.exit(1);
  }
};

startServer();

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('[ERROR] Unhandled Promise Rejection:', err.name, err.message);
  console.error(err.stack);
  if (server) {
    server.close(() => {
      disconnectDB().then(() => process.exit(1));
    });
  } else {
    process.exit(1);
  }
});

// Graceful shutdown on termination signals
const gracefulShutdown = (signal) => {
  console.log(`\n[SHUTDOWN] ${signal} signal received. Closing HTTP server & database connection...`);
  if (server) {
    server.close(async () => {
      console.log('[SHUTDOWN] HTTP server closed.');
      await disconnectDB();
      console.log('[SHUTDOWN] Exiting process cleanly.');
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
