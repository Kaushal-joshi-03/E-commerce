import { Router } from 'express';
import DashboardController from './dashboard.controller.js';
import authenticate from '../../middlewares/authenticate.js';
import authorize from '../../middlewares/authorize.js';
import { ROLES } from '../../constants/roles.js';

const router = Router();

router.use(authenticate);

// Seller Dashboard Analytics
router.get('/seller', authorize(ROLES.SELLER), DashboardController.getSellerDashboard);

// Admin Platform Analytics
router.get('/admin', authorize(ROLES.ADMIN), DashboardController.getAdminDashboard);

export default router;
