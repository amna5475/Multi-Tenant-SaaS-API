const express = require('express');
const { registerTenantController, loginController } = require('../controllers/authController');

const router = express.Router();

/**
 * @swagger
 * /auth/register-tenant:
 *   post:
 *     summary: Register a new tenant (Company) and its admin user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - companyName
 *               - adminEmail
 *               - adminPassword
 *             properties:
 *               companyName:
 *                 type: string
 *               adminEmail:
 *                 type: string
 *               adminPassword:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tenant and Admin successfully registered
 *       409:
 *         description: Email already exists
 *       400:
 *         description: Missing required fields
 */
router.post('/register-tenant', registerTenantController);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login for a user belonging to a specific tenant
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tenantId
 *               - email
 *               - password
 *             properties:
 *               tenantId:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Successful login
 *       401:
 *         description: Invalid credentials
 *       404:
 *         description: Tenant not found
 */
router.post('/login', loginController);

module.exports = router;

