/**
 * @swagger
 * /updatecontent:
 *   post:
 *     summary: Update content
 *     description: Update existing content in the system.
 *     tags:
 *       - Content
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ContentID:
 *                 type: integer
 *               ProductID:
 *                 type: integer
 *               CategoryID:
 *                 type: integer
 *               Title:
 *                 type: string
 *               Description:
 *                 type: string
 *               StreamName:
 *                 type: string
 *               FontCoverUriID:
 *                 type: integer
 *               BackCoverPath:
 *                 type: string
 *               Poster:
 *                 type: string
 *               ContentBody:
 *                 type: string
 *               PostingLocation:
 *                 type: string
 *               StatusID:
 *                 type: integer
 *               StartDate:
 *                 type: string
 *                 format: date-time
 *               EndDate:
 *                 type: string
 *                 format: date-time
 *               Author:
 *                 type: string
 *               TagID:
 *                 type: string
 *               IsTrashed:
 *                 type: boolean
 *               Views:
 *                 type: integer
 *               IsTrending:
 *                 type: boolean
 *               TrailerUrl:
 *                 type: string
 *               IsPublish:
 *                 type: boolean
 *               UriID:
 *                 type: integer
 *               FontCoverRef:
 *                 type: string
 *             required:
 *               - ContentID
 *               - Title
 *     responses:
 *       201:
 *         description: Content successfully updated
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
// You should define the 'Content' schema in your Swagger options based on your data structure.

// For example:
// components:
//   schemas:
//     Content:
//       type: object
//       properties:
        // Define the properties based on your content response structure
//       required:
 // List required properties
