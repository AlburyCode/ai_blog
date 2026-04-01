import { Router, Request, Response } from 'express';
import { Category } from '../models';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// GET /api/categories — lista todas las categorías
router.get('/', async (_req: Request, res: Response): Promise<void> => {
  const categories = await Category.findAll({ order: [['name', 'ASC']] });
  res.json(categories);
});

// POST /api/categories — crear categoría (privado)
router.post('/', authMiddleware, async (req: Request, res: Response): Promise<void> => {
  const { name } = req.body;

  const slug = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');

  const category = await Category.create({ name, slug });
  res.status(201).json(category);
});

// PUT /api/categories/:id — actualizar categoría (privado)
router.put('/:id', authMiddleware, async (req: Request, res: Response): Promise<void> => {
  const { name } = req.body;

  const category = await Category.findByPk(Number(req.params.id));

  if (!category) {
    res.status(404).json({ error: 'Categoría no encontrada' });
    return;
  }

  const slug = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');

  await category.update({ name, slug });
  res.json(category);
});

// DELETE /api/categories/:id — eliminar categoría (privado)
router.delete('/:id', authMiddleware, async (req: Request, res: Response): Promise<void> => {
  const category = await Category.findByPk(Number(req.params.id));

  if (!category) {
    res.status(404).json({ error: 'Categoría no encontrada' });
    return;
  }

  await category.destroy();
  res.json({ message: 'Categoría eliminada' });
});

export default router;
