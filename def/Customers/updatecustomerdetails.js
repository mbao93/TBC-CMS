/**
 * @swagger
 * /updatecustomerdetails:
 *   post:
 *     summary: Update customer details
 *     description: Update details for a specific customer.
 *     tags:
 *       - Customers
 *     requestBody:
 *       description: Customer data to be updated
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             # Define the structure of the request body based on your data model
 *     responses:
 *       200:
 *         description: Successfully updated customer details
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
 *                     # Define the structure of each updated customer details based on your response
 *                 error:
 *                   type: boolean
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Customers' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Customers:
//       type: object
//       properties:
        // Define the properties based on your response structure
//       required:
 // List required properties
