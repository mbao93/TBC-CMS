/**
 * @swagger
 * /deleteuserstatus:
 *   post:
 *     summary: Delete user status
 *     description: Delete an existing user status based on the provided StatusID.
 *     tags:
 *       - User Status
 *     requestBody:
 *       description: User status details to be deleted
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               StatusID:
 *                 type: integer
 *             required:
 *               - StatusID
 *     responses:
 *       200:
 *         description: Successfully deleted user status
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
        // Define the properties based on your response structure
//       required:
      // List required properties
