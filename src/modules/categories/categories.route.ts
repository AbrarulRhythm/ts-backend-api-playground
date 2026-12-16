import { Router } from 'express';
import { categoriesController } from './categories.controller';
import auth from '../../middleware/auth.middleware';
import validateRequest from '../../middleware/validate.middleware';
import { createCategorySchema } from './categories.validation';

const router = Router();

router.post('/', auth('admin'), validateRequest(createCategorySchema), categoriesController.createCategory);
router.get('/', categoriesController.getAllCategories);
router.get('/:id', categoriesController.getSingleCategory);
router.put('/:id', categoriesController.updateCategory);
router.delete('/:id', categoriesController.deleteCategory);

export const categoriesRoute = router;
