/**
 * @swagger
 * /getmostviewedcontents:
 *   post:
 *     summary: Get the most viewed contents
 *     description: Retrieve the most viewed contents within a specified date range.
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
 *               TopN:
 *                 type: integer
 *                 description: Number of top contents to retrieve
 *             required:
 *               - StartDate
 *               - EndDate
 *               - TopN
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
