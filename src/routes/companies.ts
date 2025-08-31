import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';

const router = Router();

router.use(authMiddleware);

router.get('/', (req, res) => {
  res.json({ message: 'Companies list endpoint' });
});

export default router;
