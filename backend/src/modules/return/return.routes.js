import { Router } from 'express';
import ReturnController from './return.controller.js';
import authenticate from '../../middlewares/authenticate.js';
import authorize from '../../middlewares/authorize.js';
import validate from '../../middlewares/validate.js';
import { ROLES } from '../../constants/roles.js';
import {
  createReturnSchema,
  updateReturnStatusSchema,
  returnIdParamSchema,
  returnQuerySchema,
} from './return.validator.js';

const router = Router();

router.use(authenticate);

// Customer endpoints
router.post('/', validate(createReturnSchema), ReturnController.createReturnRequest);
router.get('/my-returns', validate(returnQuerySchema), ReturnController.getUserReturns);
router.get('/:id', validate(returnIdParamSchema), ReturnController.getReturnById);

// Admin endpoints
router.get('/admin/all', authorize(ROLES.ADMIN), validate(returnQuerySchema), ReturnController.getAllReturns);
router.patch(
  '/admin/:id/status',
  authorize(ROLES.ADMIN),
  validate(updateReturnStatusSchema),
  ReturnController.processReturnStatus
);

export default router;
