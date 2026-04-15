/**
 * @swagger
 * /updatepackage:
 *   post:
 *     summary: Update package information
 *     description: Update details of a package in the system.
 *     tags:
 *       - Packages
 *     requestBody:
 *       description: Package details to be updated
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               PackageID:
 *                 type: number
 *               PackageName:
 *                 type: string
 *               PackagePrice:
 *                 type: number
 *               DurationInDays:
 *                 type: integer
 *             required:
 *               - PackageID
 *               - PackageName
 *               - PackagePrice
 *               - DurationInDays
 *     responses:
 *       200:
 *         description: Successfully updated package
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
 *                   # Define the structure of each package result based on your response
 *                 error:
 *                   type: boolean
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Packages' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Packages:
//       type: object
//       properties:
        // Define the properties based on your packages response structure
//       required:
 // List required properties
