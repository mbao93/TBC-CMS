/**
 * @swagger
 * /updatecategory:
 *   post:
 *     summary: Update a category by ID
 *     tags:
 *       - Category
 *     requestBody:
 *       description: Category data to update
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               CategoryID:
 *                 type: integer
 *                 description: The ID of the category to update
 *               CategoryName:
 *                 type: string
 *                 description: The new name for the category
 *               Description:
 *                 type: string
 *                 description: The new description for the category
 *             example:
 *               CategoryID: 1
 *               CategoryName: Updated Category
 *               Description: This is an updated category description.
 *     responses:
 *       200:
 *         description: Successful update
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: A success message
 *               example:
 *                 message: Category updated successfully
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: An error message
 *               example:
 *                 error: An error occurred while updating the category
 */
