/**
 * @swagger
 * /deleteasdvert:
 *   post:
 *     summary: Delete an advertisement
 *     description: Delete an existing advertisement from the system.
 *     tags:
 *       - Advertisements
 *     requestBody:
 *       description: Advertisement details to be deleted
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               AdvertID:
 *                 type: integer
 *             required:
 *               - AdvertID
 *     responses:
 *       200:
 *         description: Successfully deleted advertisement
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
 *                   # Define the structure of the 'Data' object based on your response
 *                 error:
 *                   type: boolean
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Advertisement' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Advertisement:
//       type: object
//       properties:
      // Define the properties based on your response structure
//       required:
        // List required properties
