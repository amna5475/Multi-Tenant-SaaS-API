const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const {
  listProjectsController,
  createProjectController,
  deleteProjectController,
  restoreProjectController,
} = require('../controllers/projectController');

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Project:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         tenantId:
 *           type: string
 *           format: uuid
 *         name:
 *           type: string
 *         createdByUserId:
 *           type: string
 *           format: uuid
 *         createdAt:
 *           type: string
 *           format: date-time
 *         deletedAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 */

// All routes below require a valid JWT
router.use(requireAuth);

/**
 * @swagger
 * /projects:
 *   get:
 *     summary: Get all projects for the authenticated user's tenant with pagination and filtering
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of projects to return
 *       - in: query
 *         name: offset
 *         schema:
 *           type: integer
 *           default: 0
 *         description: Number of projects to skip
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search projects by name (case-insensitive)
 *       - in: query
 *         name: includeDeleted
 *         schema:
 *           type: boolean
 *           default: false
 *         description: Whether to include soft-deleted projects
 *     responses:
 *       200:
 *         description: List of projects with metadata
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 projects:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Project'
 *                 total:
 *                   type: integer
 *                 limit:
 *                   type: integer
 *                 offset:
 *                   type: integer
 */
router.get('/', listProjectsController);

/**
 * @swagger
 * /projects:
 *   post:
 *     summary: Create a new project (Admin only)
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Project created
 *       403:
 *         description: Forbidden (Requires admin role)
 */
router.post('/', requireRole('admin'), createProjectController);

/**
 * @swagger
 * /projects/{id}:
 *   delete:
 *     summary: Soft-delete a project (Admin only)
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: The project ID to delete
 *     responses:
 *       200:
 *         description: Project soft-deleted successfully
 *       404:
 *         description: Project not found
 *       403:
 *         description: Forbidden
 */
router.delete('/:id', requireRole('admin'), deleteProjectController);

/**
 * @swagger
 * /projects/{id}/restore:
 *   post:
 *     summary: Restore a soft-deleted project (Admin only)
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: The project ID to restore
 *     responses:
 *       200:
 *         description: Project restored successfully
 *       403:
 *         description: Forbidden
 */
router.post('/:id/restore', requireRole('admin'), restoreProjectController);

module.exports = router;

