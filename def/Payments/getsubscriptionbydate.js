/**
 * @swagger
 * /getsubscriptionsbydate:
 *   post:
 *     summary: Get subscriptions by date range
 *     description: Retrieve subscriptions within a specified date range.
 *     tags:
 *       - Subscriptions
 *     requestBody:
 *       description: Date range for subscription retrieval
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               StartDate:
 *                 type: string
 *                 format: date-time
 *               EndDate:
 *                 type: string
 *                 format: date-time
 *             required:
 *               - StartDate
 *               - EndDate
 *     responses:
 *       200:
 *         description: Successfully retrieved subscriptions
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
 *                     # Define the structure of each subscription result based on your response
 *                 error:
 *                   type: boolean
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Subscriptions' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Subscriptions:
//       type: object
//       properties:
       // Define the properties based on your subscriptions response structure
//       required:
 // List required properties
