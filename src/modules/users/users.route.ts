import { Router } from 'express';
import { usersController } from './users.controller';
import validateRequest from '../../middleware/validate.middleware';
import { createUserValidationSchema, updateUserSchama } from './users.validation';

const router = Router();

router.post('/', validateRequest(createUserValidationSchema), usersController.createUser);
router.get('/', usersController.getAllUser);
router.get('/:id', usersController.getSingleUser);
router.patch('/:id', validateRequest(updateUserSchama), usersController.updateUser);
router.delete('/:id', usersController.userDelete);

export const userRoute = router;
