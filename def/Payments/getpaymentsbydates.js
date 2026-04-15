/**
 * @swagger
 * /getpaymentsbydate:
 *   post:
 *     summary: Get payments by date range
 *     description: Retrieve payments within a specified date range.
 *     tags:
 *       - Payments
 *     requestBody:
 *       description: Date range for payment retrieval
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
 *         description: Successfully retrieved payments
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
 *                     # Define the structure of each payment result based on your response
 *                 error:
 *                   type: boolean
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Payments' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Payments:
//       type: object
//       properties:
         // Define the properties based on your response structure
//       required:
  // List required properties
