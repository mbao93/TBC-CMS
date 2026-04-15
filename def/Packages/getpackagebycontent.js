/**
 * @swagger
 * /getpackagebycontent:
 *   post:
 *     summary: Get package by content ID
 *     description: Retrieve package information associated with a specific content ID.
 *     tags:
 *       - Packages
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ContentID:
 *                 type: integer
 *             required:
 *               - ContentID
 *     responses:
 *       200:
 *         description: Package information retrieved successfully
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
 *                   description: Object containing package information
 *                 error:
 *                   type: boolean
 *                   description: Indicates whether an error occurred during the operation
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Package' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Package:
//       type: object
//       properties:
//         // Define the properties based on your package response structure
//       required:
//       - // List required properties
