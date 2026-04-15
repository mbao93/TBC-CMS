/**
 * @swagger
 * /getallpackages:
 *   get:
 *     summary: Get all packages
 *     description: Retrieve a list of all packages from the system.
 *     responses:
 *       200:
 *         description: Successful response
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
 *                     # Define your Data schema based on the actual response
 *                 error:
 *                   type: boolean
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 Message:
 *                   type: string
 *                 Status:
 *                   type: integer
 *                 Data:
 *                   type: array
 *                   items: {}
 *                 error:
 *                   type: boolean
 *     tags:
 *       - Packages
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Packages' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Packages:
//       type: object
//       properties:
//         ...
//       required:
//         ...
