/**
 * @swagger
 * /getallnotifications:
 *   get:
 *     summary: Get all notifications
 *     description: Retrieve all notifications from the database.
 *     tags:
 *       - Notifications
 *     responses:
 *       200:
 *         description: Notifications successfully retrieved
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               # Define the structure of your response data
 *               properties:
 *                 Message:
 *                   type: array
 *                   description: Array containing information about the operation
 *                   items:
 *                     type: object
 *                     properties:
 *                       info:
 *                         type: string
 *                         description: Information message
 *                 Status:
 *                   type: integer
 *                   description: Status code indicating the result of the operation
 *                 Data:
 *                   type: array
 *                   description: Array containing the retrieved notifications
 *                   items:
 *                     type: object
 *                     # Define the properties of a single notification based on your data model
 *                 error:
 *                   type: boolean
 *                   description: Indicates whether an error occurred during the operation
 *       500:
 *         description: Internal server error
 */

// Don't forget to include any relevant information for your response schema.
// You should define the 'Notification' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Notification:
//       type: object
//       properties:
        // Define the properties based on your notification response structure
//       required:
// List required properties
