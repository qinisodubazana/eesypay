import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';

const router = Router();

router.use(authMiddleware);

router.get('/health', (req, res) => {
  res.json({ message: 'AI service health check', status: 'operational' });
});

export default router;
