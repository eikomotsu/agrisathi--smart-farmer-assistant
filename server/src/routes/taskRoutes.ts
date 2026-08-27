import { Router, Response } from 'express';
import crypto from 'crypto';
import { dbRun, dbAll, dbGet } from '../db/database.js';
import { optionalAuthenticateToken, AuthenticatedRequest } from '../security/auth.js';

export const taskRouter = Router();

// GET /api/v1/tasks
taskRouter.get('/', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    const tasks = await dbAll('SELECT * FROM farm_tasks WHERE user_id = ? ORDER BY due_date ASC', [userId]);

    // Seed default tasks if empty
    if (tasks.length === 0 && userId === 'default_demo_user') {
      const defaultTasks = [
        { id: 't-1', crop_name: 'Sharbati Wheat', title: 'First Top Dressing Urea Application', description: 'Apply 35kg urea per acre followed by light irrigation', due_date: 'Tomorrow, 08:00 AM', priority: 'high', completed: 0, category: 'fertilizer' },
        { id: 't-2', crop_name: 'Bt Cotton', title: 'Yellow Sticky Trap Inspection', description: 'Check for whitefly count and install bio-agents if needed', due_date: 'Oct 28', priority: 'medium', completed: 0, category: 'pest' },
        { id: 't-3', crop_name: 'Soyabean', title: 'Soil Moisture Sensor Recalibration', description: 'Verify capacitive soil probe telemetry readings', due_date: 'Oct 30', priority: 'low', completed: 1, category: 'irrigation' },
      ];

      for (const t of defaultTasks) {
        await dbRun(
          'INSERT OR IGNORE INTO farm_tasks (id, user_id, crop_name, title, description, due_date, priority, completed, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [t.id, 'default_demo_user', t.crop_name, t.title, t.description, t.due_date, t.priority, t.completed, t.category]
        );
      }
      const seeded = await dbAll('SELECT * FROM farm_tasks WHERE user_id = ?', [userId]);
      res.json({ success: true, data: seeded });
      return;
    }

    res.json({ success: true, data: tasks });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/tasks
taskRouter.post('/', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    const { cropName, title, description, dueDate, priority, category } = req.body;

    if (!title) {
      res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Task title is required.' } });
      return;
    }

    const taskId = `task_${crypto.randomUUID()}`;
    await dbRun(
      `INSERT INTO farm_tasks (id, user_id, crop_name, title, description, due_date, priority, completed, category)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        taskId,
        userId,
        cropName || 'General Farm',
        title,
        description || '',
        dueDate || 'This week',
        priority || 'medium',
        0,
        category || 'general',
      ]
    );

    const created = await dbGet('SELECT * FROM farm_tasks WHERE id = ?', [taskId]);
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
});

// PUT /api/v1/tasks/:id/toggle
taskRouter.put('/:id/toggle', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    const taskId = req.params.id;

    const task = await dbGet<{ completed: number }>('SELECT completed FROM farm_tasks WHERE id = ? AND user_id = ?', [taskId, userId]);
    if (!task) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Task not found.' } });
      return;
    }

    const newStatus = task.completed === 1 ? 0 : 1;
    await dbRun('UPDATE farm_tasks SET completed = ? WHERE id = ? AND user_id = ?', [newStatus, taskId, userId]);

    res.json({ success: true, data: { id: taskId, completed: newStatus } });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/v1/tasks/:id
taskRouter.delete('/:id', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    const taskId = req.params.id;

    await dbRun('DELETE FROM farm_tasks WHERE id = ? AND user_id = ?', [taskId, userId]);
    res.json({ success: true, message: 'Task removed successfully.' });
  } catch (err) {
    next(err);
  }
});
