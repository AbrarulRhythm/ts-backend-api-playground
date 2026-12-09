import { Router } from 'express';
import { authController } from './auth.controller';
import validateRequest from '../../middleware/validate.middleware';
import { userLoginValidationSchema } from './auth.validation';

const router = Router();

router.post('/login', validateRequest(userLoginValidationSchema), authController.loginUser);

export const authRoute = router;
