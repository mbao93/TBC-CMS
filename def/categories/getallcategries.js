/**
 * @swagger
 * /getallcategory:
 *   get:
 *     summary: Get all categories.
 *     description: Retrieve a list of all categories.
 *     tags:
 *       - Category
 *     responses:
 *       '200':
 *         description: Successful retrieval of categories.
 *         content:
 *           application/json:
 *             example:
 *               - CategoryID: 1
 *                 CategoryName: "Category 1"
 *                 Description: "Description 1"
 *               - CategoryID: 2
 *                 CategoryName: "Category 2"
 *                 Description: "Description 2"
 *       '500':
 *         description: Internal server error.
 */