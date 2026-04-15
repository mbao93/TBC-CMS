/**
 * @swagger
 * /getsalesperpackage:
 *   post:
 *     summary: Get sales per package by date
 *     description: Retrieve sales data per package within a specified date range.
 *     tags:
 *       - Sales
 *     requestBody:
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
 *         description: Successful retrieval of sales data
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
 *                     # Define the structure of the 'Data' array items based on your response
 *                 error:
 *                   type: boolean
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Sales' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Sales:
//       type: object
//       properties:
//         // Define the properties based on your response structure
//       required:
//         - // List required properties
