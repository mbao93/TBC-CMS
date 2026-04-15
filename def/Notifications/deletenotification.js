/**
 * @swagger
 * /deletenotification:
 *   post:
 *     summary: Delete a notification
 *     description: Delete a notification based on the provided NotificationID.
 *     tags:
 *       - Notifications
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               NotificationID:
 *                 type: integer
 *                 description: ID of the notification to be deleted
 *             required:
 *               - NotificationID
 *     responses:
 *       200:
 *         description: Notification successfully deleted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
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
 *                   description: Array containing any additional data related to the operation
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
