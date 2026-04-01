import { Router, Request, Response } from 'express';
import { Comment, Post } from '../models';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// GET /api/comments — lista todos los comentarios con el post asociado (privado)
router.get('/', authMiddleware, async (_req: Request, res: Response): Promise<void> => {
  const comments = await Comment.findAll({
    include: [
      { model: Post, as: 'post', attributes: ['id', 'title'] },
    ],
    order: [['createdAt', 'DESC']],
  });
  res.json(comments);
});

export default router;
