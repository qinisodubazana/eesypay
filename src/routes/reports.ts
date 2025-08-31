import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';

const router = Router();

router.use(authMiddleware);

router.get('/', (req, res) => {
  res.json({ message: 'Reports endpoint' });
});

export default router;
