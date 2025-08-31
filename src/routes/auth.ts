import { Router } from 'express';
import { body } from 'express-validator';
import { validateRequest } from '@/middleware/validation';

const router = Router();

// Login
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  validateRequest
], (req, res) => {
  // TODO: Implement login logic
  res.json({ message: 'Login endpoint' });
});

// Register
router.post('/register', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('companyName').notEmpty(),
  validateRequest
], (req, res) => {
  // TODO: Implement registration logic
  res.json({ message: 'Register endpoint' });
});

export default router;
