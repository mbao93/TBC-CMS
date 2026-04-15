/**
 * @swagger
 * /deletecategory:
 *   post:
 *     summary: Delete a category.
 *     description: Delete a category from the database.
 *     tags:
 *      - Category
 *     requestBody:
 *       required: true
 *       description: JSON object containing category details.
 *       content:
 *         application/json:
 *           example:
 *             CategoryID: 1
 *     responses:
 *       '201':
 *         description: Successful deletion of the category.
 *         content:
 *           application/json:
 *             example:
 *               CategoryID: 1
 *       '500':
 *         description: Internal server error.
 */