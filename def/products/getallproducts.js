/**
 * @swagger
 * /getallproducts:
 *   get:
 *     summary: Get all products.
 *     description: Retrieve a list of all products.
 *     tags:
 *       - Product
 *     responses:
 *       '200':
 *         description: Successful retrieval of products.
 *         content:
 *           application/json:
 *             example:
 *               - ProductID: 1
 *                 ProductName: "Product 1"
 *                 ProductType: "Type 1"
 *                 Description: "Description 1"
 *               - ProductID: 2
 *                 ProductName: "Product 2"
 *                 ProductType: "Type 2"
 *                 Description: "Description 2"
 *       '500':
 *         description: Internal server error.
 */