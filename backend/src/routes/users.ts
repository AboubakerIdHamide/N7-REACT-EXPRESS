import { Router, Request, Response } from 'express';
import * as userStore from '../data/users';
import { CreateUserDto, UpdateUserDto } from '../types/user';

const router = Router();

// GET /api/users - Get all users
router.get('/', (_req: Request, res: Response) => {
  const users = userStore.getAll();
  res.json(users);
});

// GET /api/users/:id - Get user by ID
router.get('/:id', (req: Request, res: Response) => {
  const user = userStore.getById(req.params.id);
  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  res.json(user);
});

// POST /api/users - Create new user
router.post('/', (req: Request<{}, {}, CreateUserDto>, res: Response) => {
  const { name, email } = req.body;

  if (!name || !email) {
    res.status(400).json({ error: 'Name and email are required' });
    return;
  }

  const newUser = userStore.create(name, email);
  res.status(201).json(newUser);
});

// PUT /api/users/:id - Update user
router.put('/:id', (req: Request<{ id: string }, {}, UpdateUserDto>, res: Response) => {
  const { name, email } = req.body;
  const updatedUser = userStore.update(req.params.id, name, email);

  if (!updatedUser) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  res.json(updatedUser);
});

// DELETE /api/users/:id - Delete user
router.delete('/:id', (req: Request, res: Response) => {
  const deleted = userStore.remove(req.params.id);

  if (!deleted) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  res.status(204).send();
});

export default router;
