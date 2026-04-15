/**
 * @swagger
 * /getnoofviewsbydatetime:
 *   post:
 *     summary: Get the number of views by datetime range
 *     description: Retrieve the number of views within a specified date range.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               StartDate:
 *                 type: string
 *                 format: date-time
 *                 description: Start date of the date range
 *               EndDate:
 *                 type: string
 *                 format: date-time
 *                 description: End date of the date range
 *             required:
 *               - StartDate
 *               - EndDate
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
 *                   type: object
 *                   # Define your Data schema based on the actual response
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
