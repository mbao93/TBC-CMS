/**
 * @swagger
 * /removecontentpackage:
 *   post:
 *     summary: Remove content from a package
 *     description: Remove content associated with a package.
 *     tags:
 *       - Content
 *     requestBody:
 *       description: Content removal details
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               PackageID:
 *                 type: integer
 *               ContentID:
 *                 type: integer
 *             required:
 *               - PackageID
 *               - ContentID
 *     responses:
 *       201:
 *         description: Content successfully removed from the package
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
 *                   # Define the structure of each response based on your response data
 *                 error:
 *                   type: boolean
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Content' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Content:
//       type: object
//       properties:
         // Define the properties based on your content response structure
//       required:
 // List required properties
