/**
 * @swagger
 * components:
 *   schemas:
 *     addcategory:
 *       type: object
 *       properties:
 *         CategoryName:
 *           type: string
 *           description: The new name of the Category.
 *         Description:
 *           type: string
 *           description: Description of the category.
 *       required:
 *         - GroupName
 *         - Description
 *
 * */

/**
* @swagger
* /addcategory:
*   post:
*     summary: Add a new category.
*     description: |
*       Add a new category to the database.
*     tags:
*       - Category            
*     requestBody:
*       required: true
*       description: JSON object containing role details.
*       content:
*         application/json:
*           schema:
*             $ref: '#/components/schemas/addcategory'
*     responses:
*       '200':
*         description: Successful response with category.
*       '500':
*         description: Internal server error.
*/