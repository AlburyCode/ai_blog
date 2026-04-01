import { Router, Request, Response } from 'express';
import { Op } from 'sequelize';
import { Post, Category, User, Comment } from '../models';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// GET /api/posts — posts publicados
router.get('/', async (_req: Request, res: Response): Promise<void> => {
  const posts = await Post.findAll({
    where: { published: true },
    include: [
      { model: Category, as: 'category' },
      { model: User, as: 'author', attributes: ['id', 'email'] },
    ],
    order: [['createdAt', 'DESC']],
  });
  res.json(posts);
});

// GET /api/posts/admin/all — todos los posts (privado)
router.get('/admin/all', authMiddleware, async (_req: Request, res: Response): Promise<void> => {
  const posts = await Post.findAll({
    include: [
      { model: Category, as: 'category' },
      { model: User, as: 'author', attributes: ['id', 'email'] },
    ],
    order: [['createdAt', 'DESC']],
  });
  res.json(posts);
});

// GET /api/posts/:slug — detalle de un post
router.get('/:slug', async (req: Request, res: Response): Promise<void> => {
  const post = await Post.findOne({
    where: { slug: req.params.slug },
    include: [
      { model: Category, as: 'category' },
      { model: User, as: 'author', attributes: ['id', 'email'] },
      { model: Comment, as: 'comments', order: [['createdAt', 'ASC']] },
    ],
  });

  if (!post) {
    res.status(404).json({ error: 'Post no encontrado' });
    return;
  }

  res.json(post);
});

// POST /api/posts — crear post (privado)
router.post('/', authMiddleware, async (req: Request, res: Response): Promise<void> => {
  const { title, content, excerpt, categoryId, published } = req.body;

  const slug = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');

  // El payload JWT solo contiene email; obtenemos el id desde la BD
  const user = await User.findOne({ where: { email: req.user!.email } });
  if (!user) {
    res.status(401).json({ error: 'Usuario no encontrado' });
    return;
  }

  const post = await Post.create({
    title,
    slug,
    content,
    excerpt,
    categoryId,
    published: published ?? false,
    userId: user.id,
  });

  res.status(201).json(post);
});

// PUT /api/posts/:id — actualizar post (privado)
router.put('/:id', authMiddleware, async (req: Request, res: Response): Promise<void> => {
  const post = await Post.findByPk(Number(req.params.id));

  if (!post) {
    res.status(404).json({ error: 'Post no encontrado' });
    return;
  }

  const { title, content, excerpt, categoryId, published } = req.body;

  if (title && title !== post.title) {
    const slug = title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');
    await post.update({ title, slug, content, excerpt, categoryId, published });
  } else {
    await post.update({ content, excerpt, categoryId, published });
  }

  res.json(post);
});

// DELETE /api/posts/:id — eliminar post (privado)
router.delete('/:id', authMiddleware, async (req: Request, res: Response): Promise<void> => {
  const post = await Post.findByPk(Number(req.params.id));

  if (!post) {
    res.status(404).json({ error: 'Post no encontrado' });
    return;
  }

  await post.destroy();
  res.json({ message: 'Post eliminado' });
});

// POST /api/posts/:postId/comments — añadir comentario (público)
router.post('/:postId/comments', async (req: Request, res: Response): Promise<void> => {
  const { authorName, authorEmail, content } = req.body;

  const post = await Post.findByPk(Number(req.params.postId));
  if (!post) {
    res.status(404).json({ error: 'Post no encontrado' });
    return;
  }

  const comment = await Comment.create({
    postId: Number(req.params.postId),
    authorName,
    authorEmail,
    content,
  });

  res.status(201).json(comment);
});

export default router;
