/**
 * @swagger
 * /deletetag:
 *   post:
 *     summary: Delete tag.
 *     description: Delete a tag from the database.
 *     tags:
 *       - Tags
 *     requestBody:
 *       required: true
 *       description: JSON object containing tag details.
 *       content:
 *         application/json:
 *           example:
 *             TagID: 1
 *     responses:
 *       '201':
 *         description: Successful deletion of the tag.
 *         content:
 *           application/json:
 *             example:
 *               TagID: 1
 *       '500':
 *         description: Internal server error.
 */