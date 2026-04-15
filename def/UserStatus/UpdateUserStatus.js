/**
 * @swagger
 * /updateuserstatus:
 *   post:
 *     summary: Update user status
 *     description: Update an existing user status with the provided information.
 *     tags:
 *       - User Status
 *     requestBody:
 *       description: User status details to be updated
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               StatusID:
 *                 type: integer
 *               StatusName:
 *                 type: string
 *               Description:
 *                 type: string
 *             required:
 *               - StatusID
 *               - StatusName
 *               - Description
 *     responses:
 *       200:
 *         description: Successfully updated user status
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
