/**
 * @swagger
 * /updateproduct:
 *   post:
 *     summary: Update product information
 *     description: Update details of a product in the system.
 *     tags:
 *       - Product
 *     requestBody:
 *       description: Product details to be updated
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ProductID:
 *                 type: integer
 *               ProductName:
 *                 type: string
 *               ProductType:
 *                 type: string
 *               Description:
 *                 type: string
 *             required:
 *               - ProductID
 *               - ProductName
 *               - ProductType
 *     responses:
 *       200:
 *         description: Successfully updated product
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
 *                     # Define the structure of each product result based on your response
 *                 error:
 *                   type: boolean
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Products' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Products:
//       type: object
//       properties:
         // Define the properties based on your products response structure
//       required:
  // List required properties
