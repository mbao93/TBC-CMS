/**
 * @swagger
 * /adddepartment:
 *   post:
 *     summary: Add a new department.
 *     description: Add a new department to the database.
 *     tags:
 *       - Department      
 *     requestBody:
 *       required: true
 *       description: JSON object containing department details.
 *       content:
 *         application/json:
 *           example:
 *             DepartmentName: "Sample Department"
 *             Description: "This is a sample department."
 *     responses:
 *       '201':
 *         description: Successful addition of the department.
 *         content:
 *           application/json:
 *             example:
 *               DepartmentID: 1
 *               DepartmentName: "Sample Department"
 *               Description: "This is a sample department."
 *       '500':
 *         description: Internal server error.
 */