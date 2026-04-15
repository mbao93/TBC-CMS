/**
 * @swagger
 * /adduserstatus:
 *   post:
 *     summary: Add a new user status
 *     description: Add a new user status with the provided information.
 *     tags:
 *       - User Status
 *     requestBody:
 *       description: User status details to be added
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               StatusName:
 *                 type: string
 *               Description:
 *                 type: string
 *             required:
 *               - StatusName
 *               - Description
 *     responses:
 *       200:
 *         description: Successfully added a new user status
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 Message:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       info:
 *                         type: string
 *                 Status:
 *                   type: integer
 *                 Data:
 *                   type: object
 *                   # Define the structure of the 'Data' object based on your response
 *                 error:
 *                   type: boolean
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'UserStatus' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     UserStatus:
//       type: object
//       properties:
//         // Define the properties based on your response structure
//       required:

