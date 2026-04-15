/**
 * @swagger
 * /deleteproduct:
 *   post:
 *     summary: Delete product.
 *     description: Delete a product from the database.
 *     tags:
 *       - Product
 *     requestBody:
 *       required: true
 *       description: JSON object containing product details.
 *       content:
 *         application/json:
 *           example:
 *             ProductID: 1
 *     responses:
 *       '201':
 *         description: Successful deletion of the product.
 *         content:
 *           application/json:
 *             example:
 *               ProductID: 1
 *       '500':
 *         description: Internal server error.
 */