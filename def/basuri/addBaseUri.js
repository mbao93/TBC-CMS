/**
 * @swagger
 * /addbaseuri:
 *   post:
 *     summary: Add a new base URI
 *     description: Add a new base URI to the system.
 *     tags:
 *       - Base URI
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Title:
 *                 type: string
 *                 description: Title of the base URI
 *               BaseURI:
 *                 type: string
 *                 description: The base URI
 *               Description:
 *                 type: string
 *                 description: Description of the base URI
 *             required:
 *               - Title
 *               - BaseURI
 *     responses:
 *       200:
 *         description: Base URI successfully added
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
 *                   type: array
 *                   description: Array containing any additional data related to the operation
 *                 error:
 *                   type: boolean
 *                   description: Indicates whether an error occurred during the operation
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'BaseURI' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     BaseURI:
//       type: object
//       properties:
        // Define the properties based on your base URI response structure
//       required:
       // List required properties
