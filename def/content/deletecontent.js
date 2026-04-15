/**
 * @swagger
 * /deletecontent:
 *   post:
 *     summary: Delete content.
 *     description: Delete content from the database.
 *     tags:
 *       - Content
 *     requestBody:
 *       required: true
 *       description: JSON object containing content details.
 *       content:
 *         application/json:
 *           example:
 *             ContentID: 1
 *     responses:
 *       '201':
 *         description: Successful deletion of the content.
 *         content:
 *           application/json:
 *             example:
 *               ContentID: 1
 *       '500':
 *         description: Internal server error.
 */