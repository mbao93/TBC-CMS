/**
 * @swagger
 * /addpackage:
 *   post:
 *     summary: Add a new package
 *     description: Add a new package to the system.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               PackageName:
 *                 type: string
 *                 description: The name of the package.
 *               PackagePrice:
 *                 type: number
 *                 format: float
 *                 description: The price of the package.
 *               DurationInDays:
 *                 type: integer
 *                 description: The duration of the package in days.
 *             required:
 *               - PackageName
 *               - PackagePrice
 *               - DurationInDays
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
 *       - Packages
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Packages' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Packages:
//       type: object
//       properties:
//         ...
//       required:
//         ...
