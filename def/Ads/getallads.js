/**
 * @swagger
 * /getalladverts:
 *   get:
 *     summary: Get all advertisements
 *     description: Retrieve a list of all advertisements from the system.
 *     tags:
 *       - Advertisements
 *     responses:
 *       200:
 *         description: Successfully retrieved advertisements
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
 *                   type: array
 *                   items:
 *                     type: object
 *                     # Define the structure of each advertisement based on your response
 *                 error:
 *                   type: boolean
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Advertisement' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Advertisement:
//       type: object
//       properties:
        // Define the properties based on your response structure
//       required:
  // List required properties
