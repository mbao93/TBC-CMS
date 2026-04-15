/**
 * @swagger
 * definitions:
 *   TagUpdate:
 *     type: object
 *     properties:
 *       TagID:
 *         type: integer
 *         description: The ID of the tag to update.
 *       TagName:
 *         type: string
 *         description: The updated tag name.
 *       Frequency:
 *         type: string
 *         description: The updated tag frequency.
 *       Description:
 *         type: string
 *         description: The updated tag description.
 */

/**
 * @swagger
 * /updatetag:
 *   post:
 *     summary: Update a tag by ID
 *     tags:
 *       - Tags
 *     parameters:
 *       - in: body
 *         name: tag
 *         description: The tag object to update.
 *         required: true
 *         schema:
 *           $ref: '#/definitions/TagUpdate'
 *     responses:
 *       200:
 *         description: Tag updated successfully.
 *       500:
 *         description: Failed to update tag.
 */
