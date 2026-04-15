/**
 * @swagger
 * /getalltags:
 *   get:
 *     summary: Get all tags.
 *     description: Retrieve a list of all tags.
 *     tags:
 *       - Tags
 *     responses:
 *       '200':
 *         description: Successful retrieval of tags.
 *         content:
 *           application/json:
 *             example:
 *               - TagID: 1
 *                 TagName: "Tag 1"
 *                 Frequency: 10
 *                 Description: "Description 1"
 *               - TagID: 2
 *                 TagName: "Tag 2"
 *                 Frequency: 5
 *                 Description: "Description 2"
 *       '500':
 *         description: Internal server error.
 */