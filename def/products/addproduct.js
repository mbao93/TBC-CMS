/**
 * @swagger
 * /addproduct:
 *   post:
 *     summary: Add a new product.
 *     description: Add a new product to the database.
 *     tags:
 *       - Product
 *     requestBody:
 *       required: true
 *       description: JSON object containing product details.
 *       content:
 *         application/json:
 *           example:
 *             ProducttName: "Sample Product"
 *             ProducttType: "Type A"
 *             Description: "This is a sample product."
 *     responses:
 *       '201':
 *         description: Successful addition of the product.
 *         content:
 *           application/json:
 *             example:
 *               ProductID: 1
 *               ProducttName: "Sample Product"
 *               ProducttType: "Type A"
 *               Description: "This is a sample product."
 *       '500':
 *         description: Internal server error.
 */
