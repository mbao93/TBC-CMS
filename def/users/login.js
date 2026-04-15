/**
 * @swagger
 * /login:
 *   post:
 *     summary: User login
 *     description: Authenticate a user and generate a JWT token for authorization.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               UserName:
 *                 type: string
 *               Password:
 *                 type: string
 *             required:
 *               - UserName
 *               - Password
 *     responses:
 *       200:
 *         description: Successful login
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 UserName:
 *                   type: string
 *                 Password:
 *                   type: string
 *                 token:
 *                   type: string
 *               required:
 *                 - id
 *                 - UserName
 *                 - Password
 *                 - token
 *       400:
 *         description: Invalid credentials or missing input
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Authentication' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Authentication:
//       type: object
//       properties:
//         id:
//           type: integer
//         UserName:
//           type: string
//         Password:
//           type: string
//         token:
//           type: string
//       required:
//         - id
//         - UserName
//         - Password
//         - token
