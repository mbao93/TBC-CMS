/**
 * @swagger
 * /updateuri:
 *   post:
 *     summary: Update URI
 *     description: Update a URI in the database.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               BaseURIID:
 *                 type: integer
 *               Title:
 *                 type: string
 *               BaseURI:
 *                 type: string
 *               Description:
 *                 type: string
 *     tags:
 *       - Base URI
 *     responses:
 *       '200':
 *         description: Successfully updated URI.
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
 *                     properties:
 *                       // Define properties returned in the response Data here
 *                 error:
 *                   type: boolean
 *       '500':
 *         description: Internal server error.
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
 *                   items:
 *                     type: object
 *                 error:
 *                   type: boolean
 */

