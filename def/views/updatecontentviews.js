/**
 * @swagger
 * /updatecontentviews:
 *   post:
 *     summary: Update content views
 *     description: Update the number of views for a specific content.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ContentID:
 *                 type: integer
 *                 description: ID of the content to update views
 *               Views:
 *                 type: integer
 *                 description: Number of views to update for the content
 *             required:
 *               - ContentID
 *               - Views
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
 *       - Views
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Views' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Views:
//       type: object
//       properties:
//         ...
//       required:
//         ...
