/**
 * @swagger
 * /deleteuri:
 *   post:
 *     summary: Delete URI
 *     description: Delete a URI from the system.
 *     tags:
 *       - Base URI
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               BaseURIID:
 *                 type: integer
 *             required:
 *               - BaseURIID
 *     responses:
 *       200:
 *         description: URI successfully deleted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 Message:
 *                   type: array
 *                   description: Array containing information about the operation
 *                   items:
 *                     type: object
 *                     properties:
 *                       info:
 *                         type: string
 *                         description: Information message
 *                 Status:
 *                   type: integer
 *                   description: Status code indicating the result of the operation
 *                 Data:
 *                   type: object
 *                   description: Object containing any additional data related to the operation
 *                 error:
 *                   type: boolean
 *                   description: Indicates whether an error occurred during the operation
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'URI' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     URI:
//       type: object
//       properties:
// Define the properties based on your URI response structure
//       required:
// List required properties
