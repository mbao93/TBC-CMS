/**
 * @swagger
 * /deletedepartment:
 *   post:
 *     summary: Delete department.
 *     description: Delete a department from the database.
 *     tags:
 *       - Department
 *     requestBody:
 *       required: true
 *       description: JSON object containing department details.
 *       content:
 *         application/json:
 *           example:
 *             DepartmentID: 1
 *     responses:
 *       '201':
 *         description: Successful deletion of the department.
 *         content:
 *           application/json:
 *             example:
 *               DepartmentID: 1
 *       '500':
 *         description: Internal server error.
 */