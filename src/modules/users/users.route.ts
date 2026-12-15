import { Router } from 'express';
import { usersController } from './users.controller';
import validateRequest from '../../middleware/validate.middleware';
import { createUserValidationSchema, updateUserSchema } from './users.validation';
import auth from '../../middleware/auth.middleware';

const router = Router();

router.post('/', validateRequest(createUserValidationSchema), usersController.createUser);
router.get('/', auth('admin'), usersController.getAllUser);
router.get('/:id', auth('admin'), usersController.getSingleUser);
router.patch('/:id', auth('admin'), validateRequest(updateUserSchema), usersController.updateUser);
router.delete('/:id', auth('admin'), usersController.userDelete);

export const userRoute = router;
