/**
 * @swagger
 * /getallcontent:
 *   get:
 *     summary: Retrieve all contents
 *     description: Get a list of all available contents.
 *     responses:
 *       200:
 *         description: A list of contents
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Content'
 *     tags:
 *       - Content
 */

// Don't forget to add the 'Content' schema definition in your Swagger options (swaggerJSDoc).
// You should define it in your 'components/schemas' section in the Swagger options.

// For example:
// components:
//   schemas:
//     Content:
//       type: object
//       properties:
//         id:
//           type: integer
//         title:
//           type: string
//         description:
//           type: string
//         ...
//       required:
//         - id
//         - title
//         - description

// Make sure to include any other relevant information for your 'Content' schema.
