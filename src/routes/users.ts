import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';

const router = Router();

router.use(authMiddleware);

router.get('/profile', (req, res) => {
  res.json({ message: 'User profile endpoint' });
});

export default router;
