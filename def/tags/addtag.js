/**
 * @swagger
 * /addtag:
 *   post:
 *     summary: Add a new tag.
 *     description: Add a new tag to the database.
 *     tags:
 *      - Tags
 *     requestBody:
 *       required: true
 *       description: JSON object containing tag details.
 *       content:
 *         application/json:
 *           example:
 *             TagName: "Tags"
 *             Frequency: 5
 *             Description: "This is a sample tag."
 *     responses:
 *       '201':
 *         description: Successful addition of the tag.
 *         content:
 *           application/json:
 *             example:
 *               TagID: 1
 *               TagName: "Tags"
 *               Frequency: 5
 *               Description: "This is a sample tag."
 *       '500':
 *         description: Internal server error.
 */