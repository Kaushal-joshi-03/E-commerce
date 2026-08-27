import { Router } from 'express';
import HomeController from './home.controller.js';

const router = Router();

// Public home landing endpoint
router.get('/', HomeController.getLandingData);

export default router;
