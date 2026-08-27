import mongoose from 'mongoose';
import dns from 'dns';
import { env } from './env.js';

// Resolve DNS SRV lookup issues on Windows / ISP DNS resolvers
try {
  dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (e) {
  // Ignore if unsupported in environment
}

let isConnected = false;
let retryCount = 0;
const MAX_RETRIES = env.nodeEnv === 'production' ? 5 : 2;
const RETRY_INTERVAL_MS = env.nodeEnv === 'production' ? 5000 : 1500;

export const connectDB = async () => {
  if (isConnected) {
    console.log('[Database] Using existing MongoDB connection');
    return;
  }

  const options = {
    serverSelectionTimeoutMS: env.nodeEnv === 'production' ? 5000 : 3000,
    socketTimeoutMS: 45000,
    maxPoolSize: 20,
    minPoolSize: 5,
    autoIndex: env.nodeEnv !== 'production',
  };

  const connectWithRetry = async () => {
    try {
      console.log(`[Database] Attempting connection to MongoDB (Attempt ${retryCount + 1}/${MAX_RETRIES})...`);
      const conn = await mongoose.connect(env.mongoUri, options);
      isConnected = true;
      retryCount = 0;
      console.log(`[Database] MongoDB Connected successfully: ${conn.connection.host}/${conn.connection.name}`);
    } catch (err) {
      console.error(`[Database] Connection Error: ${err.message}`);
      retryCount += 1;
      if (retryCount < MAX_RETRIES) {
        console.log(`[Database] Retrying in ${RETRY_INTERVAL_MS / 1000}s...`);
        await new Promise((resolve) => setTimeout(resolve, RETRY_INTERVAL_MS));
        return connectWithRetry();
      } else {
        console.error('[Database] Max retries reached.');
        console.error('[Database] TIP: If using MongoDB Atlas, make sure your current IP address is whitelisted (Network Access -> Add 0.0.0.0/0 or Current IP).');
        if (env.nodeEnv === 'production') {
          process.exit(1);
        }
      }
    }
  };

  // Mongoose lifecycle event listeners
  mongoose.connection.on('connected', () => {
    console.log('[Database Event] Mongoose connected to MongoDB cluster');
  });

  mongoose.connection.on('error', (err) => {
    console.error(`[Database Event] Mongoose connection error: ${err.message}`);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('[Database Event] Mongoose connection disconnected');
    isConnected = false;
  });

  mongoose.connection.on('reconnected', () => {
    console.log('[Database Event] Mongoose reconnected to MongoDB');
    isConnected = true;
  });

  await connectWithRetry();
};

export const disconnectDB = async () => {
  if (isConnected) {
    await mongoose.connection.close();
    isConnected = false;
    console.log('[Database] MongoDB connection closed cleanly');
  }
};

export default connectDB;
