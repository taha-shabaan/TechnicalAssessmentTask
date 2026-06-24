import { Router } from 'express';
import { taskController } from '../controllers/task.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import {
  createTaskSchema,
  updateTaskSchema,
  listTasksQuerySchema,
} from '../validators/task.validator';

const router = Router({ mergeParams: true });

router.use(authenticate);

/**
 * @swagger
 * /api/projects/{projectId}/tasks:
 *   post:
 *     tags: [Tasks]
 *     security: [{ bearerAuth: [] }]
 *     summary: Create a task under a project
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               status: { type: string, enum: [pending, in_progress, done] }
 *               priority: { type: string, enum: [low, medium, high] }
 *               dueDate: { type: string, format: date-time }
 *     responses:
 *       201:
 *         description: Task created
 */
router.post('/', validate(createTaskSchema), taskController.create.bind(taskController));

/**
 * @swagger
 * /api/projects/{projectId}/tasks:
 *   get:
 *     tags: [Tasks]
 *     security: [{ bearerAuth: [] }]
 *     summary: List tasks for a project
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10 }
 *       - in: query
 *         name: sortBy
 *         schema: { type: string, enum: [title, status, priority, dueDate, createdAt, updatedAt] }
 *       - in: query
 *         name: sortOrder
 *         schema: { type: string, enum: [ASC, DESC] }
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [pending, in_progress, done] }
 *       - in: query
 *         name: priority
 *         schema: { type: string, enum: [low, medium, high] }
 *     responses:
 *       200:
 *         description: Paginated list of tasks
 */
router.get(
  '/',
  validate(listTasksQuerySchema, 'query'),
  taskController.findAll.bind(taskController)
);

/**
 * @swagger
 * /api/projects/{projectId}/tasks/{taskId}:
 *   get:
 *     tags: [Tasks]
 *     security: [{ bearerAuth: [] }]
 *     summary: Get task by ID
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Task details
 */
router.get('/:taskId', taskController.findById.bind(taskController));

/**
 * @swagger
 * /api/projects/{projectId}/tasks/{taskId}:
 *   put:
 *     tags: [Tasks]
 *     security: [{ bearerAuth: [] }]
 *     summary: Update task
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               status: { type: string, enum: [pending, in_progress, done] }
 *               priority: { type: string, enum: [low, medium, high] }
 *               dueDate: { type: string, format: date-time }
 *     responses:
 *       200:
 *         description: Task updated
 */
router.put(
  '/:taskId',
  validate(updateTaskSchema),
  taskController.update.bind(taskController)
);

/**
 * @swagger
 * /api/projects/{projectId}/tasks/{taskId}:
 *   delete:
 *     tags: [Tasks]
 *     security: [{ bearerAuth: [] }]
 *     summary: Delete task
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Task deleted
 */
router.delete('/:taskId', taskController.delete.bind(taskController));

export default router;
