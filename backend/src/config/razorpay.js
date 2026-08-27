import Razorpay from 'razorpay';
import { env } from './env.js';

let razorpayInstance = null;

if (env.razorpay.keyId && env.razorpay.keySecret) {
  razorpayInstance = new Razorpay({
    key_id: env.razorpay.keyId,
    key_secret: env.razorpay.keySecret,
  });
  console.log('[Razorpay] Razorpay SDK initialized successfully');
} else {
  console.warn('[Razorpay] Razorpay API keys not fully configured. Using mock fallback in development.');
}

export default razorpayInstance;
