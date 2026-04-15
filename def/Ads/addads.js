/**
 * @swagger
 * /addadverts:
 *   post:
 *     summary: Add an advertisement
 *     description: Add a new advertisement to the system.
 *     tags:
 *       - Advertisements
 *     requestBody:
 *       description: Advertisement details to be added
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               AdvertTitle:
 *                 type: string
 *               StartDate:
 *                 type: string
 *                 format: date-time
 *               EndDate:
 *                 type: string
 *                 format: date-time
 *               Advertiser:
 *                 type: string
 *               DurationInSeconds:
 *                 type: integer
 *               FilePath:
 *                 type: string
 *               TargetAudience:
 *                 type: string
 *               AdvertType:
 *                 type: string
 *               Priority:
 *                 type: integer
 *               ClickThroughURL:
 *                 type: string
 *             required:
 *               - AdvertTitle
 *               - StartDate
 *               - EndDate
 *               - Advertiser
 *               - DurationInSeconds
 *               - FilePath
 *               - TargetAudience
 *               - AdvertType
 *               - Priority
 *               - ClickThroughURL
 *     responses:
 *       200:
 *         description: Successfully added advertisement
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
