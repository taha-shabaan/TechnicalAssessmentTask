import { Router } from 'express';
import { projectController } from '../controllers/project.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import {
  createProjectSchema,
  updateProjectSchema,
  listProjectsQuerySchema,
} from '../validators/project.validator';

const router = Router();

router.use(authenticate);

/**
 * @swagger
 * /api/projects:
 *   post:
 *     tags: [Projects]
 *     security: [{ bearerAuth: [] }]
 *     summary: Create a new project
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
 *               status: { type: string, enum: [active, on_hold, completed, archived] }
 *     responses:
 *       201:
 *         description: Project created
 */
router.post('/', validate(createProjectSchema), projectController.create.bind(projectController));

/**
 * @swagger
 * /api/projects:
 *   get:
 *     tags: [Projects]
 *     security: [{ bearerAuth: [] }]
 *     summary: List projects for authenticated user
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10 }
 *       - in: query
 *         name: sortBy
 *         schema: { type: string, enum: [title, status, createdAt, updatedAt] }
 *       - in: query
 *         name: sortOrder
 *         schema: { type: string, enum: [ASC, DESC] }
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [active, on_hold, completed, archived] }
 *     responses:
 *       200:
 *         description: Paginated list of projects
 */
router.get(
  '/',
  validate(listProjectsQuerySchema, 'query'),
  projectController.findAll.bind(projectController)
);

/**
 * @swagger
 * /api/projects/{id}:
 *   get:
 *     tags: [Projects]
 *     security: [{ bearerAuth: [] }]
 *     summary: Get project by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Project details
 *       404:
 *         description: Project not found
 */
router.get('/:id', projectController.findById.bind(projectController));

/**
 * @swagger
 * /api/projects/{id}:
 *   put:
 *     tags: [Projects]
 *     security: [{ bearerAuth: [] }]
 *     summary: Update project
 *     parameters:
 *       - in: path
 *         name: id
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
 *               status: { type: string, enum: [active, on_hold, completed, archived] }
 *     responses:
 *       200:
 *         description: Project updated
 */
router.put(
  '/:id',
  validate(updateProjectSchema),
  projectController.update.bind(projectController)
);

/**
 * @swagger
 * /api/projects/{id}:
 *   delete:
 *     tags: [Projects]
 *     security: [{ bearerAuth: [] }]
 *     summary: Delete project
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Project deleted
 */
router.delete('/:id', projectController.delete.bind(projectController));

export default router;
