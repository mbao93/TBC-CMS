/**
 * @swagger
 * /searchpayments:
 *   post:
 *     summary: Search payments
 *     description: Search payments based on various parameters.
 *     tags:
 *       - Payments
 *     requestBody:
 *       description: Payment search criteria
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             # Define the structure of the request body based on your data model
 *     responses:
 *       200:
 *         description: Successfully retrieved payment search results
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
